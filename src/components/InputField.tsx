interface inputprops{
    reference: any ;
    placeholder?: string;
}
export function InputField({placeholder, reference}:inputprops){
    return <div>
        <input placeholder={placeholder} ref={reference} className="border rounded-md px-4 py-2 outline-none m-1 "/>
    </div>
} 