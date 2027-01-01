import type { ItemFormProps } from './dynamic-component-renderer';
import ImageSizeButton from './image-size-button';

export default function InitialOnlyForm({ id, item, dispatch }: ItemFormProps) {
    const imageSrc: string | undefined =
        typeof item.content === 'object' && item.content !== null && 'src' in item.content &&
        typeof item.content.src === 'string'
            ? item.content.src
            : undefined;

    return (
        <div className="flex items-center gap-3">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-md border bg-white p-1">
                {imageSrc && <img src={imageSrc} alt="Maricel L. Caballero initial" className="max-h-full max-w-full object-contain" />}
            </div>
            <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">Maricel L. Caballero</p>
                <p className="text-xs text-muted-foreground">Initial image only — no stamp or signature</p>
            </div>
            <ImageSizeButton dispatch={dispatch} id={id} width={item.width} />
        </div>
    );
}
