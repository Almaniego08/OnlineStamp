import { IconSignature } from '@tabler/icons-react';
import AddTileButton from './add-tile-button';
import { State, Item } from '../util/stamps-reducer-types';
import { initialMLC } from '../data/images';

type Props = {
    addItem: (item: Item) => void;
    state: State;
    disabled?: boolean;
};

export function InitialOnly({ addItem, state, disabled }: Props) {
    const handleAdd = () => {
        const maxId = state.items.reduce((max, item) => {
            const numericId = Number(item.id);
            return Number.isFinite(numericId) ? Math.max(max, numericId) : max;
        }, 0);

        addItem({
            id: String(maxId + 1),
            component: 'InitialOnlyForm',
            height: 30,
            width: 25,
            x: 65,
            y: 35,
            isShown: true,
            type: 'image',
            content: initialMLC,
        });
    };

    return (
        <AddTileButton
            icon={<IconSignature size={18} />}
            label="INITIAL ONLY"
            hint="Maricel L. Caballero"
            onClick={handleAdd}
            disabled={disabled}
        />
    );
}
