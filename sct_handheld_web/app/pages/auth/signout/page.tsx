"use client";
import React from "react";
import { useRef } from "react";
// import Avatar from "@mui/material/Avatar";
// import Button from "@mui/material/Button";
// import CssBaseline from "@mui/material/CssBaseline";
// import TextField from "@mui/material/TextField";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
//import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useEffect, useState } from "react";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

//import { useRouter,Router } from "next/router";
import { useRouter } from "next/navigation";

import Stack from "@mui/material/Stack";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
import Button from "@mui/material/Button";
import axios from 'axios';

import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
//import { useCookies } from "react-cookie";
//import { useCookies } from "next-client-cookies";

function Copyright(props: any) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright © "}
      <Link color="inherit">sScanner</Link> {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

const defaultTheme = createTheme();

export default function Page() {
  //const cookies = useCookies();
  const [loading, setLoading] = useState(false);
  const { push } = useRouter();
  const [conn, setConn] = React.useState("");
/*   const [cookies, setCookie, removeCookie] = useCookies([
    "signin",
    "page_name",
  ]); */

  const router = useRouter();

  //let session_json: any = "";

  const logout=() => {

  }

  useEffect(() => {
    if (hasCookie("sScanner_conn")) {
      const cnn:any = getCookie("sScanner_conn")
      setConn(cnn.toString());
    }
    setLoading(true);
    let session_json: any = "";
    session_json = getCookie("session");
    const data = {userCode:JSON.parse(session_json).username}
    const url =  process.env.BASE_URL + "/logout";
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: url,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        endpoint: getCookie("sScanner_conn"),
      },
      data: data,
    };
    axios.request(config)
      .then(function (response) {
        console.log(response.data);
        deleteCookie("session");
        deleteCookie("page_name");
        push('/');
      })
      .catch(function (error) {
        console.log(error);
      });

  }, []);

  return (
    <div className="border-menu">
      <Card
        sx={{ minWidth: 275, maxWidth: 500, margin: "auto", marginTop: 0 }}
        variant="outlined"
      >
        <CardContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            sx={{
              height: 80,
              width: 260,
              maxHeight: { xs: 200, md: 150 },
              maxWidth: { xs: 330, md: 250 },
              marginTop: 3,
            }}
            src="/sScanner.png"
          />
        </CardContent>
        <CardContent sx={{ marginTop: 5 }}>
          <Stack spacing={5} direction="column">
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Box sx={{ height: 60 }}>
                <Fade
                  in={loading}
                  style={{
                    transitionDelay: loading ? "800ms" : "0ms",
                  }}
                  unmountOnExit
                >
                  <CircularProgress />
                </Fade>
              </Box>
              <Button sx={{ m: 2 }}>
                <h2>{loading ? "Sign Out ..." : "Sign Out ..."}</h2>
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </div>
  );
}
