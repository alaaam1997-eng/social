import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Controller, useForm, type Path } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { zodResolver } from "@hookform/resolvers/zod"
import InputField from "../component/InputField/InputField"
import { registerSchema, type registerValuesType } from "../schemas/RegesterSchema"
import { creatUser } from "@/api/auth.api"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { LoaderCircle } from "lucide-react"


type FormFieldType = {
  htmlFor: string;
  label: string;
  name: Path<registerValuesType>;
  id: string;
  type:string;
  placeholder: string;
};


const formFields:FormFieldType[] = [
  {
    htmlFor: "name",
    label: "Name",
    name: "name",
    id: "name",
    type: "text",
    placeholder: "Enter Your Name",
  },
  {
    htmlFor: "username",
    label: "Username",
    name: "username",
    id: "username",
    type: "text",
    placeholder: "Enter Your Username",
  },
  {
    htmlFor: "email",
    label: "Email",
    name: "email",
    id: "email",
    type: "email",
    placeholder: "Enter Your Email",
  },
  {
    htmlFor: "dateOfBirth",
    label: "Date of Birth",
    name: "dateOfBirth",
    id: "dateOfBirth",
    type: "date",
    placeholder: "Enter Your Date of Birth",
  },
  {
    htmlFor: "password",
    label: "Password",
    name: "password",
    id: "password",
    type: "password",
    placeholder: "Enter Your Password",
  },
  {
    htmlFor: "rePassword",
    label: "Confirm Password",
    name: "rePassword",
    id: "rePassword",
    type: "password",
    placeholder: "Confirm Your Password",
  },
];
export default function RegisterPage() {
  const [msg,setMsg] = useState<String|null>(null)
  const navigate = useNavigate()
  const [loading,setLoadin] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<registerValuesType>({
    defaultValues: {
      gender: "male",
    },
    resolver: zodResolver(registerSchema),
  })
  async function registerUser(values: registerValuesType) {
    setLoadin(true)
    try{
      console.log(values)
      const result =await creatUser(values)
      console.log(result,'result');
      setMsg(result.message)
      if(result.success){
        setTimeout(()=>{
          navigate('/login')
        },3000) 

      }

    }catch(err){
      if(err instanceof Error){

        console.dir(err.message,'from regester page comp');
        setMsg(err.message)
      }
      
    }
    finally{
      setLoadin(false)
    }
    
  }
  return (
    <div className="container bg-blue-300 p-5">
      <h1 className="p-6 text-6xl">Explore the things you love</h1>
      <h1 className="p-6 text-3xl">Regester Now .</h1>
      <form onSubmit={handleSubmit(registerUser)} className="rounded p-5">
        {formFields.map((field, index) => <InputField<registerValuesType> errMsg={errors[field.name]?.message} key={index} {...field} register={register} />)}
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <RadioGroup
              name={field.name}
              onValueChange={field.onChange}
              value={field.value}
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
            </RadioGroup>
          )}
        />

        <Button disabled={loading} type="submit"> {loading? <LoaderCircle className="animate-spin"/>: "Submin"} </Button>
        {msg && <p>{msg}</p>}
      </form>
    </div>
  )
}
