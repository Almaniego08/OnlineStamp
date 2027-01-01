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
    approver: { label: "MARICEL L. CABALLERO", data: initialMLC },
    people: [
        { id: "jacqueline", label: "JACQUELINE E. FERRER", fullName: "JACQUELINE E. FERRER", data: signatureJEF },
        { id: "maricel", label: "MARICEL L. CABALLERO", fullName: "MARICEL L. CABALLERO", data: signatureMLC },
    ],
    defaultPersonId: "jacqueline",
    personLabel: "Released by",
};

export default function StampReleasedForm({ id, dispatch }: ItemFormProps) {
    return <StampFormBase id={id} dispatch={dispatch} {...CONFIG} />;
}
