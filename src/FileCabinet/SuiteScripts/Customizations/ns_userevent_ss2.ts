/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */

import type { EntryPoints } from 'N/types';
import * as log from 'N/log';
import { sayHello } from '@Helpers/ns_helper';

/**
 * Runs before a record is submitted.
 */
export function beforeSubmit(context: EntryPoints.UserEvent.beforeSubmitContext): void {
  log.debug({
    title: 'ns_userevent_ss2 => beforeSubmit',
    details: sayHello(),
  });

  if (context.type === context.UserEventType.CREATE) {
    const memo = context.newRecord.getValue('memo') as string;
    context.newRecord.setValue('memo', memo || 'Created via ns-boilerplate');
  }
}

/**
 * Runs after a record is submitted.
 */
export function afterSubmit(context: EntryPoints.UserEvent.afterSubmitContext): void {
  log.debug({
    title: 'ns_userevent_ss2 => afterSubmit',
    details: `After submit for record ${context.newRecord.id}`,
  });
}
