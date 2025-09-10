import { useState } from "react";
import {
    Typography,
    Container,
    Box,
} from "@mui/material";
import Layout from "@/components/layout/Layout";

const Report = () => {

    return (
        <>
            <Layout>
                <Container maxWidth="" sx={{ mt: 10, textAlign: "left" }}>
                    <Typography variant="h4" gutterBottom sx={{ textAlign: "left", px: 3, borderBottom: "1px solid #00000030", lineHeight: "4rem" }}>
                        Report
                    </Typography>
                    <Box
                        sx={{
                            mt: 0,
                            px: 3,
                            // maxWidth: "500px",
                            margin: "0 auto",
                            textAlign: "left",
                            lineHeight: "4rem"
                        }}
                    >
                        <Typography variant="subtitle1" gutterBottom>
                            Why are you reporting this Profle?
                        </Typography>
                        <Typography variant="subtitle2" gutterBottom>
                            Your report is anonymous.If someone is in immidiate danger,call the emergency services - don’t wait.
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            I just don’t like it.
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            Bulling or unwanted contact
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            Suicide,self-injury or eating disorders
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            violence, hate or exploitation
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            Selling or promoting restricted item
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            Scam, fraud or spam
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            False information
                        </Typography>


                    </Box>
                </Container>
            </Layout>
        </>
    );
};

export default Report;
