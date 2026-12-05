import * as log from 'N/log';
import { beforeSubmit, afterSubmit } from '../src/FileCabinet/SuiteScripts/Customizations/ns_userevent_ss2';

jest.mock('N/log');

describe('ns_userevent_ss2', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('beforeSubmit logs a debug message and updates the memo on create', () => {
    const context = {
      type: 'CREATE',
      UserEventType: { CREATE: 'CREATE' },
      newRecord: {
        getValue: jest.fn().mockReturnValue('test memo'),
        setValue: jest.fn(),
      },
      oldRecord: null,
    } as any;

    beforeSubmit(context);

    expect(log.debug).toHaveBeenCalled();
    expect(context.newRecord.setValue).toHaveBeenCalledWith('memo', 'test memo');
  });

  it('afterSubmit logs a debug message', () => {
    const context = {
      type: 'EDIT',
      UserEventType: { CREATE: 'CREATE' },
      newRecord: { id: 123 },
      oldRecord: null,
    } as any;

    afterSubmit(context);

    expect(log.debug).toHaveBeenCalled();
  });
});
