import { EntityType, SearchBase } from "../general";

export interface SystemLogsType extends EntityType {
  userId?: string;
  appUserName?: string;
  userName?: string;
  timestamp?: Date | Dayjs;
  ipAddress?: string;
  level?: string;
  logLevelName?: string;
  type?: string;
  message?: string;
  maQuanLyId?: string;
  maQuanLyName?: string;
}

export interface SystemLogsCreateOrUpdateType {
  id?: string;
  userId?: string;
  userName?: string;
  timestamp?: Date;
  type?: string;
  iPAddress?: string;
  level?: string;
  message?: string;
}

export interface SystemLogsSearchType extends SearchBase {
  userName?: string;
  timestampFrom?: Date | dayjs;
  timestampTo?: Date | dayjs;
  iPAddress?: string;
  level?: string;
  type?: string;
  message?: string;
  userId?: string;
  timestamp?: Date[];
}
