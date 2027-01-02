import { IconRubberStamp } from '@tabler/icons-react';
import AddTileButton from './add-tile-button';
import { State, Item } from '../util/stamps-reducer-types';
import {
    received_stamp,
    initialMLC,
} from '../data/images';
import { rgb } from 'pdf-lib';

export interface IAppProps {
    addItem: (item: Item) => void;
    state: State;
    disabled?: boolean;
}

export function Received({ addItem, state, disabled }: IAppProps) {
    const getMaxId = (): string => {
        return state.items
            .reduce((max, item) => {
                if (item.id) {
                    const numericId = parseInt(item.id, 10);

                    if (!isNaN(numericId)) {
                        return Math.max(max, numericId);
                    }
                }

                return max;
            }, 0)
            .toString();
    };

    const handleAddItems = () => {
        const id = String(Number(getMaxId()) + 1);

        /*
         * Subcomponent IDs:
         *
         * 1 = Tracking Number
         * 2 = Date
         * 3 = Time
         * 4 = Approver Initial
         * 5 = Receiver Signature
         * 6 = Receiver Name
         */

        /*
         * TRACKING NUMBER
         */
        const trackingNo: Item = {
            id: '1',
            component: 'StampReceivedForm',
            height: 0,
            width: 0,
            x: 101.4,
            y: 109.2,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 10.4,
            fontStyle: 'narrow-bold',
            content: '',
        };

        /*
         * DATE
         */
        const date: Item = {
            id: '2',
            component: 'StampReceivedForm',
            height: 0,
            width: 0,
            x: 84.5,
            y: 84.5,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 10.4,
            fontStyle: 'narrow-bold',
            content: '',
        };

        /*
         * TIME
         */
        const time: Item = {
            id: '3',
            component: 'StampReceivedForm',
            height: 0,
            width: 0,
            x: 84.5,
            y: 96.2,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 11.7,
            fontStyle: 'narrow-bold',
            content: '',
        };

        /*
         * APPROVER INITIAL
         *
         * Default:
         * Maricel L. Caballero
         */
        const approverInitial: Item = {
            id: '4',
            component: 'StampReceivedForm',
            height: 39,
            width: 32.5,
            x: 201.5,
            y: 58.5,
            isShown: true,
            type: 'image',
            content: initialMLC,
        };

        /*
         * RECEIVER SIGNATURE
         *
         * The actual signature is selected
         * inside StampReceivedForm.
         *
         * Default receiver:
         * Silva Ganados
         */
        const receiverSignature: Item = {
            id: '5',
            component: 'StampReceivedForm',
            height: 49.4,
            width: 65,
            x: 84.5,
            y: 45.5,
            isShown: true,
            type: 'image',
            content: '',
        };

        /*
         * RECEIVER NAME
         *
         * This is the text that will appear
         * underneath the receiver's signature.
         *
         * It will be updated automatically when
         * the receiver is changed in StampReceivedForm.
         */
        const receiverName: Item = {
            id: '6',
            component: 'StampReceivedForm',
            height: 0,
            width: 104,
            x: 84.5,
            y: 74.1,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 9.1,
            fontStyle: 'narrow-bold',
            content: '',
        };

        /*
         * RECEIVED STAMP
         */
        const stamp: Item = {
            id,
            component: 'StampReceivedForm',
            height: 143,
            width: 221,
            x: 25,
            y: 25,
            isShown: true,
            type: 'image',
            content: received_stamp,
            opacity: 0.8,
            subcomponents: [
                trackingNo,
                date,
                time,
                approverInitial,
                receiverSignature,
                receiverName,
            ],
        };

        addItem(stamp);
    };

    return (
        <AddTileButton icon={<IconRubberStamp size={18} />} label="RECEIVED" hint="Stamp + signature" onClick={handleAddItems} disabled={disabled} />
    );
}