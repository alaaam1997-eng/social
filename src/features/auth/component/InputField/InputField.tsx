import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { FieldValues, Path, UseFormRegister } from "react-hook-form";
interface InputFieldProps<T extends FieldValues> {
    htmlFor: string,
    errMsg: string | undefined,
    label: string,
    register: UseFormRegister<T>,
    name:Path<T>,
    id:string,
    type:string,
    placeholder:string
}

export default function InputField<T extends FieldValues>({ htmlFor, errMsg, label, register, name, id, type, placeholder }:InputFieldProps<T>) {
    return (
        <Field className="my-5">
            <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
            <Input
                {...register(name)}
                id={id}
                type={type}
                placeholder={placeholder}
            />
            {errMsg && <p className="text-center p-3 bg-red-500 text-slate-50">{errMsg}</p>}
        </Field>
    )
}