import StampFormBase, { StampFormConfig } from "./stamp-form-base";
import type { ItemFormProps } from "./dynamic-component-renderer";
import {
    received_stamp,
    initialJEF,
    initialMLC,
    signatureAMS,
    signatureJEF,
} from "../data/images";

const CONFIG: StampFormConfig = {
    stampImage: received_stamp,
    approver: { label: "Maricel L. Caballero", data: initialMLC },
    initialOptions: [
        { id: "jacqueline", label: "Jacqueline E. Ferrer", data: initialJEF },
        { id: "maricel", label: "Maricel L. Caballero", data: initialMLC },
    ],
    defaultInitialId: "maricel",
    people: [
        { id: "alexander", label: "Alexander Luis M. Santos", fullName: "Alexander Luis M. Santos", data: signatureAMS },
        { id: "jacqueline", label: "Jacqueline E. Ferrer", fullName: "Jacqueline E. Ferrer", data: signatureJEF },
    ],
    defaultPersonId: "alexander",
    personLabel: "Receiver",
};

export default function StampReceivedForm({ id, dispatch }: ItemFormProps) {
    return <StampFormBase id={id} dispatch={dispatch} {...CONFIG} />;
}
