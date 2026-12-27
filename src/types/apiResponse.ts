import { Message } from "@/model/User.model";

export interface apiResponse{
    success: boolean;
    message: string;
    isAcceptingMessage?: boolean;
    messages?: Array<Message>
}

