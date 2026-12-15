import {
  atom,
  selector,
  useRecoilValue,
  useSetRecoilState,
} from "recoil";
import { fetchWebPipe } from "../utils/fetchWebPipe";
import { debugLog } from "../utils/debugLog";
import { MockedPlayerDetails } from "../utils/constants";
import { PlayerData } from "../hooks/usePlayerListListener";
import { PlayerModalResp } from "@shared/playerApiTypes";

const playerDetails = {
  selectedPlayerData: selector<PlayerModalResp>({
    key: "selectedPlayerDetails",
    get: async ({ get }): Promise<PlayerModalResp> => {
      get(playerDetails.forcePlayerRefresh);
      const assocPlayer = get(playerDetails.associatedPlayer);
      if (!assocPlayer) return { error: "No player selected." };
      const assocPlayerId = assocPlayer.id;

      const res = await fetchWebPipe<PlayerModalResp>(
        `/player?mutex=current&netid=${assocPlayerId}`,
        { mockData: MockedPlayerDetails }
      );
      debugLog("FetchWebPipe", res, "PlayerFetch");

      if (!res || typeof res !== "object") return { error: "Invalid player response." };
      if ("error" in res) return res;
      if (!res.player?.isConnected) {
        return { error: "This player is no longer connected to the server." };
      }
      return res;
    },
  }),
  forcePlayerRefresh: atom({
    key: "forcePlayerRefresh",
    default: 0,
  }),
  associatedPlayer: atom<PlayerData | null>({
    key: "associatedPlayerDetails",
    default: null,
  }),
};

export const usePlayerDetailsValue = () =>
  useRecoilValue<PlayerModalResp>(playerDetails.selectedPlayerData);

export const useForcePlayerRefresh = () =>
  useSetRecoilState(playerDetails.forcePlayerRefresh);

export const useAssociatedPlayerValue = () =>
  useRecoilValue(playerDetails.associatedPlayer);

export const useSetAssociatedPlayer = () =>
  useSetRecoilState(playerDetails.associatedPlayer);
