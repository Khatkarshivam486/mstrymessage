import {
    Html,
    Head,
    Font,
    Preview,
    Heading,
    Row,
    Section,
    Text,
    Button,
} from 'react-email';

interface verificationEmailProps{
    username: string;
    otp: string;
}

export default function verificationEmail({username, otp}: verificationEmailProps){
    return (
        <Html lang="en" dir="ltr">
            <Head>
                <title>Verficiation Code</title>
                <Font
                fontFamily="Roboto"
                fallbackFontFamily="verdana"
                webFont={{
                    url: "http://fonts.gstatic.com/s/roboto/v27/KF0mCngEu92Fr1Mu4mxKKTU1Kg.woff2",
                    format: "woff2",
                }}
                fontWeight={400}
                fontStyle="normal"
                />
            </Head>
            <Preview>Hero&apos;s your verfication code: {otp}</Preview>

            <Section>
                <Row>
                    <Heading as="h2">Hello {username},</Heading>
                </Row>
                <Row>
                    <Text>
                        Thanks for registering, Please use the following verification code to complete your registration:
                    </Text>
                </Row>
                <Row>
                    <Text>{otp}</Text>
                </Row>
                <Row>
                    <Text>
                        If you did not request this code, please ignore this email.
                    </Text>
                </Row>

            </Section>
        </Html>
    )
} 