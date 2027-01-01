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
            x: 78,
            y: 84,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 8,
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
            x: 65,
            y: 65,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 8,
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
            x: 65,
            y: 74,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 9,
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
            height: 30,
            width: 25,
            x: 155,
            y: 45,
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
            height: 38,
            width: 50,
            x: 65,
            y: 35,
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
            width: 0,
            x: 65,
            y: 57,
            width: 80,
            isShown: true,
            type: 'text',
            color: rgb(0.345, 0.137, 0.655),
            size: 7,
            fontStyle: 'narrow-bold',
            content: '',
        };

        /*
         * RECEIVED STAMP
         */
        const stamp: Item = {
            id,
            component: 'StampReceivedForm',
            height: 110,
            width: 170,
            x: 25,
            y: 25,
            isShown: true,
            type: 'image',
            content: received_stamp,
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