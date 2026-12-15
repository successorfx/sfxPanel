import { LocaleType } from "@shared/localeMap";
import { atom, selector, useRecoilValue, useSetRecoilState } from "recoil";
import config from "../utils/config.json";
import { parseNotificationPosition } from "./notificationPosition";

interface OneSyncCtx {
  type: null | string;
  status: boolean;
}


export interface ServerCtx {
  oneSync: OneSyncCtx;
  projectName: null | string;
  maxClients: number;
  locale: string;
  localeData: LocaleType | boolean;
  switchPageKey: string;
  announceNotiPos: string;
  txAdminVersion: string;
  alignRight: boolean;
}

const serverCtx = atom<ServerCtx>({
  key: "serverCtx",
  default: config.serverCtx,
});

export const useServerCtxValue = () => useRecoilValue(serverCtx);

export const useSetServerCtx = () => useSetRecoilState(serverCtx);

const notiLocationSelector = selector({
  key: "notiLocation",
  get: ({ get }) => parseNotificationPosition(get(serverCtx).announceNotiPos),
});

export const useAnnounceNotiPosValue = () =>
  useRecoilValue(notiLocationSelector);
