import { resend } from "@/lib/resend";
import verificationEmail from "../../emails/verificationEmail";
import { apiResponse } from "@/types/apiResponse";

export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string,
    ): Promise<apiResponse> {
    try {
        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: email,
            subject: "Mystry message | Verification code",
            react: verificationEmail({username, otp: verifyCode}),
        });
        return {success: true, message: "Success to sent verification email !!"}
    } catch (emailError) {
        console.error("Error sending verification email !! ", emailError)
        return {success: false, message: "Failed to send verification email !!"}
    }
}