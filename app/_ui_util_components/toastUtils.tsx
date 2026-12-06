import { notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";

export function ErrorToast(title:string,message:string="Something went wrong"){
    return(
        notifications.show({
        id:title,
        title:title,
        message:message,
        color:"red",
        icon:<IconX size={18}/>
      })
    );
}
export function SuccessToast(message:string,title:string){
    return(
        notifications.show({
        id:title,
        title:title,
        message:message,
        color:"green",
        icon:<IconCheck size={18}/>
      })
    );
}