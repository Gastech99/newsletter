import mailchimp from "@mailchimp/mailchimp_marketing";
import { NextResponse } from "next/server";

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY!,
  server: process.env.MAILCHIMP_API_SERVER!,
});

export async function POST(request: Request) {
    try {
        const { email } = await request.json();
        if (!email) {
            return NextResponse.json(
                { message: "L'adresse mail est requise" },
                { status: 400 }
            );
        }
        await mailchimp.lists.addListMember(process.env.MAILCHIMP_AUDIENCE_ID!, {
            email_address: email,
            status: "subscribed",
        });
        return NextResponse.json(
            { message: "Abonnement réussi" },
            { status: 201 }
        );
    }catch (error) {
        return NextResponse.json(
            { message: "Erreur serveur" }, 
            { status: 500 });
    }
}

