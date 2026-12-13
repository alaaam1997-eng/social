import { Button } from "@/components/ui/button"
import { useForm, type Path } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import InputField from "../component/InputField/InputField"
import { loginUser } from "@/api/auth.api"
import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { LoaderCircle } from "lucide-react"
import { loginSchema, type loginValuesType } from "../schemas/LoginSchema"
import { AuthContext } from "@/context/AuthContext"


type FormFieldType = {
  htmlFor: string;
  label: string;
  name: Path<loginValuesType>;
  id: string;
  type:string;
  placeholder: string;
};


const formFields:FormFieldType[] = [
  {
    htmlFor: "email",
    label: "Email",
    name: "email",
    id: "email",
    type: "email",
    placeholder: "Enter Your Email",
  },
  {
    htmlFor: "password",
    label: "Password",
    name: "password",
    id: "password",
    type: "password",
    placeholder: "Enter Your Password",
  }
];
export default function LoginPage() {
  const [msg,setMsg] = useState<String|null>(null)
  const {setToken} = useContext(AuthContext)
  const navigate = useNavigate()
  const [loading,setLoadin] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginValuesType>({
    
    resolver: zodResolver(loginSchema),
  })
  async function handleLoginUser(values: loginValuesType) {
    setLoadin(true)
    try{
      console.log(values)
      const result =await loginUser(values)
      console.log(result,'result');
      setMsg(result.message)
      if(result.success){
        localStorage.setItem('token',result.data.token)
        setToken(result.data.token)
        setTimeout(()=>{
          navigate('/')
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
      <h1 className="p-6 text-3xl">Login Now .</h1>
      <form onSubmit={handleSubmit(handleLoginUser)} className="rounded p-5">
        {formFields.map((field, index) => <InputField<loginValuesType> errMsg={errors[field.name]?.message} key={index} {...field} register={register} />)}

        <Button disabled={loading} type="submit"> {loading? <LoaderCircle className="animate-spin"/>: "Submin"} </Button>
        {msg && <p>{msg}</p>}
      </form>
    </div>
  )
}
