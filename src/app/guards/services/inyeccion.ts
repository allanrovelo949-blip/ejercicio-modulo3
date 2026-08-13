import { InjectionToken, Injectable } from '@angular/core';

export const APP_CONFIG = new InjectionToken<string>('app.config');

export class LoggerBase {
  log(msg: string): void {}
}

@Injectable()
export class LoggerConcreto implements LoggerBase {
  log(msg: string): void {
    console.log(msg);
  }
}

@Injectable()
export class LoggerExistente extends LoggerConcreto {}
