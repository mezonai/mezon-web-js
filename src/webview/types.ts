declare global {
  interface Window {
    Mezon: {
      WebView?: IMezonWebView;
    };
  }
}

export enum MezonAppEvent {
  ThemeChanged = "theme_changed",
  ViewPortChanged = "viewport_changed",
  SetCustomStyle = "set_custom_style",
  ReloadIframe = "reload_iframe",

  /**
   * Response to PING post event
   */
  PONG = "PONG",

  /**
   * Response to PING post event
   */
  CURRENT_USER_INFO = "CURRENT_USER_INFO",

  /**
   * Response to SEND_BOT_ID post event
   */
  USER_HASH_INFO = "USER_HASH_INFO",

  /**
   * Response to SEND_TOKEN post event
   */
  SEND_TOKEN_RESPONSE_SUCCESS = "SEND_TOKEN_RESPONSE_SUCCESS",

  /**
   * Response to SEND_TOKEN post event
   */
  SEND_TOKEN_RESPONSE_FAILED = "SEND_TOKEN_RESPONSE_FAILED",

  /**
   * Response to GET_CLAN post event
   */
  CLAN_RESPONSE = "CLAN_RESPONSE",

  /**
   * Response to GET_CLAN_ROLES post event
   */
  CLAN_ROLES_RESPONSE = "CLAN_ROLES_RESPONSE",

  /**
   * Response to GET_CLAN_USERS post event
   */
  CLAN_USERS_RESPONSE = "CLAN_USERS_RESPONSE",

  /**
   * Response to GET_CHANNELS post event
   */
  CHANNELS_RESPONSE = "CHANNELS_RESPONSE",

  /**
   * Response to GET_CHANNEL post event
   */
  CHANNEL_RESPONSE = "CHANNEL_RESPONSE",

  /**
   * Response to CHECK_MICROPHONE_STATUS post event
   */
  MICROPHONE_STATUS = "MICROPHONE_STATUS",

  TOGGLE_MICROPHONE = "TOGGLE_MICROPHONE",
}

export enum MezonWebViewEvent {
  IframeReady = "iframe_ready",
  IframeWillReloaded = "iframe_will_reload",
  PING = "PING",
  SEND_BOT_ID = "SEND_BOT_ID",
  SEND_TOKEN = "SEND_TOKEN",
  GET_CLAN = "GET_CLAN",
  GET_CLAN_ROLES = "GET_CLAN_ROLES",
  GET_CLAN_USERS = "GET_CLAN_USERS",
  GET_CHANNEL = "GET_CHANNEL",
  GET_CHANNELS = "GET_CHANNELS",
  CHECK_MICROPHONE_STATUS = "CHECK_MICROPHONE_STATUS",
  TOGGLE_MICROPHONE = "TOGGLE_MICROPHONE",
  JOIN_ROOM = "JOIN_ROOM",
  LEAVE_ROOM = "LEAVE_ROOM",
  CREATE_VOICE_ROOM = "CREATE_VOICE_ROOM",
}

export interface SendTokenEventData {
  amount: number;
  note?: string;
  receiver_id: string;
  extra_attribute?: any;
  receiver_name?: string;
}

export interface SendBotIdEventData {
  appId: string;
}

export interface RoomEventData {
  roomId: string;
}

export interface ToggleMicrophoneEventData {
  on: boolean;
}

export type MezonEventHandler<T> = (eventType: MezonAppEvent, eventData?: T) => void;
export type EventHandlers<T> = Record<string, MezonEventHandler<T>[]>;
export type InitParams = Record<string, string | null>;

export interface IMezonWebView {
  initParams: InitParams;
  isIframe: boolean;
  onEvent<T>(eventType: MezonAppEvent, callback: MezonEventHandler<T>): void;
  offEvent<T>(eventType: MezonAppEvent, callback: MezonEventHandler<T>): void;
  postEvent<T>(
    eventType: MezonWebViewEvent,
    eventData: T | SendTokenEventData | SendBotIdEventData | RoomEventData | ToggleMicrophoneEventData,
    callback: Function,
  ): void;
  receiveEvent<T>(event: MezonAppEvent | null, eventData?: T): void;
}
