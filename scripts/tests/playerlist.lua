-- From the repository root, run lua scripts/tests/playerlist.lua.
local handlers, callbacks, rows = {}, {}, {}
local requestedNames
TX_MENU_ENABLED = true
IS_REDM = false

function RegisterNetEvent(name, fn) handlers[name] = fn end
function RegisterSecureNuiCallback(name, fn) callbacks[name] = fn end
function debugPrint() end
function TriggerServerEvent(name, names)
    assert(name == 'txsv:req:plist:getDetailed')
    requestedNames = names
end
function sendMenuMessage(name, players)
    assert(name == 'setPlayerList')
    rows = {}
    for _, row in ipairs(players) do
        rows[row.id] = row
    end
end

dofile('resource/cl_playerlist.lua')
local detailed = handlers['txcl:plist:setDetailed']
local function refresh()
    requestedNames = nil
    callbacks.signalPlayersPageOpen({}, function() end)
    return requestedNames
end

-- A snapshot may arrive before the first spawn or before the join event.
handlers['txcl:plist:setInitial']({{1, 'Avery'}})
detailed({{1, 80, 0}, {2, 60, 2, 3, 4, 'Robin'}}, {2})
assert(rows[1].name == 'Avery' and rows[1].dist == -1)
assert(rows[2].name == 'Robin' and rows[2].dist == -1 and rows[2].admin)
assert(rows[2].health == 60 and rows[2].vType == 'biking')
assert(refresh() == false)

-- Never read coordinates from a missing entity. Clear stale badges and rows.
function PlayerId() return 0 end
function GetPlayerServerId(player) assert(player == 0) return 1 end
function PlayerPedId() return 0 end
function GetEntityCoords() error('unexpected coordinate lookup') end
detailed({{1, 77, 0}, {2, 55, 0, 3, 4}, {3, 75, 0}}, {})
assert(rows[1].dist == 0 and rows[2].dist == -1 and not rows[2].admin)
assert(rows[3].name == 'unknown' and refresh() == true)
assert(refresh() == false)

-- Once the local player exists, preserve the normal two-dimensional distance.
local vector = {}
function vector3(x, y, z) return setmetatable({x = x, y = y, z = z}, vector) end
function vector.__sub(a, b) return vector3(a.x - b.x, a.y - b.y, a.z - b.z) end
function vector.__len(v) return math.sqrt(v.x ^ 2 + v.y ^ 2 + v.z ^ 2) end
function PlayerPedId() return 20 end
function GetEntityCoords(ped) assert(ped == 20) return vector3(0, 0, 12) end
detailed({{1, 77, 0}, {2, 55, 0, 3, 4}}, {})
assert(rows[2].dist == 5 and rows[2].name == 'Robin' and rows[3] == nil)
detailed({{1, 77, 0}, {2, 55, 0, 3, false}}, {})
assert(rows[2].dist == -1)

-- RedM uses locally available entities for health.
IS_REDM = true
function GetPlayerFromServerId() return 7 end
function GetPlayerPed() return 0 end
function GetPedHealthPercent(ped) assert(ped == 20) return 85 end
detailed({{1, -1, 0}, {2, -1, 0}}, {})
assert(rows[1].health == 85 and rows[2].health == -1)
handlers['txcl:plist:updatePlayer'](2, false)
assert(rows[2] == nil)
print('Player list checks passed')
