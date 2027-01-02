import StampFormBase, { StampFormConfig } from "./stamp-form-base";
import type { ItemFormProps } from "./dynamic-component-renderer";
import {
    received_stamp,
    initialJEF,
    initialMLC,
    signatureAMS,
    signatureJEF,
    signatureSSG,
} from "../data/images";

const CONFIG: StampFormConfig = {
    stampImage: received_stamp,
    approver: { label: "MARICEL L. CABALLERO", data: initialMLC },
    initialOptions: [
        { id: "jacqueline", label: "JACQUELINE E. FERRER", data: initialJEF },
        { id: "maricel", label: "MARICEL L. CABALLERO", data: initialMLC },
    ],
    defaultInitialId: "maricel",
    people: [
        { id: "alexander", label: "ALEXANDER LUIS M. SANTOS", fullName: "ALEXANDER LUIS M. SANTOS", data: signatureAMS },
        { id: "jacqueline", label: "JACQUELINE E. FERRER", fullName: "JACQUELINE E. FERRER", data: signatureJEF },
        { id: "silvia", label: "SILVIA S. GANADOS", fullName: "SILVIA S. GANADOS", data: signatureSSG },
    ],
    defaultPersonId: "alexander",
    personLabel: "Receiver",
};

export default function StampReceivedForm({ id, dispatch }: ItemFormProps) {
    return <StampFormBase id={id} dispatch={dispatch} {...CONFIG} />;
}
