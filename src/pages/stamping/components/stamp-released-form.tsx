import StampFormBase, { StampFormConfig } from "./stamp-form-base";
import type { ItemFormProps } from "./dynamic-component-renderer";
import {
    released_stamp,
    initialMLC,
    signatureJEF,
    signatureMLC,
} from "../data/images";

const CONFIG: StampFormConfig = {
    stampImage: released_stamp,
    approver: { label: "Maricel L. Caballero", data: initialMLC },
    people: [
        { id: "jacqueline", label: "Jacqueline E. Ferrer", fullName: "Jacqueline E. Ferrer", data: signatureJEF },
        { id: "maricel", label: "Maricel L. Caballero", fullName: "Maricel L. Caballero", data: signatureMLC },
    ],
    defaultPersonId: "jacqueline",
    personLabel: "Released by",
};

export default function StampReleasedForm({ id, dispatch }: ItemFormProps) {
    return <StampFormBase id={id} dispatch={dispatch} {...CONFIG} />;
}
