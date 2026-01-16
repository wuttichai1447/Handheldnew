"use client";
import React from "react";
import { useRef } from "react";
import Avatar from "@mui/material/Avatar";
import Button, { ButtonProps } from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

import { useEffect, useState } from "react";
//import { useRouter } from "next/router";
import { useRouter } from "next/navigation";
//import { useSearchParams } from "next/navigation";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import DoneIcon from "@mui/icons-material/Done";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import { styled } from "@mui/material/styles";
import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import axios from "axios";

//import { useCookies } from "next-client-cookies";
import https from "https";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
//import fs from 'fs';
//import { cookies } from 'next/headers'
//import { useCookies } from "react-cookie";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import SaveIcon from "@mui/icons-material/Save";
import WarningIcon from "@mui/icons-material/Warning";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 380,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const ColorButton5 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(grey[500]),
  backgroundColor: grey[500],
  "&:hover": {
    backgroundColor: grey[700],
  },
  width: "100%",
  height: 50,
}));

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
  const username = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);

  //const { data: session, status } = useSession();
  //let searchParams = useSearchParams();
  //const [loginError, setLoginError] = useState(false);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const { push } = useRouter();

  const [conn, setConn] = React.useState("");

  const apiEndpoint = process.env.BASE_URL + "/login";

  const [openAlert, setOpenAlert] = useState(false);
  const [msgAlert, setMsgAlert] = useState("");
  const handleCloseAlert = () => {
    //handleStop();
    setOpenAlert(false);
  };

  const handleOpenAlert = () => {
    //handleStop();
    setOpenAlert(true);
  };

  const [openSN, setOpenSN] = useState(false);
  const handleCloseSN = () => {
    setOpenSN(false);
  };
  const [msgSN, setMsgSN] = useState("");
  const [snStyle, setSnStyle] = useState("success");

  const handleLogin = () => {
    let data = {
      userCode: username.current?.value,
      passWord: password.current?.value,
    };
    console.log("handleLogin");
    /* const httpsAgent = new https.Agent({
      rejectUnauthorized: false,
    }); */
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        endpoint: conn,
      },
      data: data,
    };
    axios
      .request(config)
      .then((response) => {
        console.log("data client :: ", JSON.stringify(response.data));

        if (response.data.success) {
          const data = response.data.data;
          if (data.status === "success") {
            const menu = [
              "GoodsResceipt",
              "Delivery",
              "Stockcount",
              "StockTransfer",
              "StockOnHand",
              "ItemSearch",
            ];
            let m: string[] = [""];
            console.log("login success.");
            let mu: boolean[] = [];
            const m_raw: any = data.Menus;
            var main_array_default: boolean = true;
            for (var i = 0; i < menu.length; i++) {
              console.log("i::", i);
              console.log("menu::", menu[i]);
              main_array_default = true;
              for (var j = 0; j < m_raw.length; j++) {
                console.log("j::", j);
                console.log("response menu::", m_raw[j].menuCode);
                console.log(
                  "response menu result::",
                  m_raw[j].menuCode == menu[i]
                );
                if (m_raw[j].menuCode == menu[i]) {
                  mu.push(true);
                  main_array_default = false;
                }
              }
              if (main_array_default) {
                mu.push(false);
              }
            }
            console.log("user menu :: ", mu);

            //setCookie('session',JSON.stringify({'username':username.current?.value,'login':true,'menus':mu}));
            setCookie(
              "session",
              JSON.stringify({
                username: username.current?.value,
                login: true,
                menus: mu,
              })
            );

            push("/");
          } else {
            handleOpen();
            setSnStyle("error");
            setMsgSN(response.data.message);
            setOpenSN(true);
          }
        } else {
          setMsgAlert(response.data.message);
          setOpenAlert(true);
        }
      })
      .catch((error) => {
        console.log(error);
        //handleOpen();
        setMsgAlert(error);
        setOpenAlert(true);
      });
    /*  signIn("credentials",{
        username: username.current?.value,
        password: password.current?.value,
        redirect: true,
        callbackUrl: '/'
    }) */
  };
  //console.log("status :: " + status);

  useEffect(() => {
    console.log("env use effect :: ", process.env.BASE_ENDPOINT);
    if (hasCookie("sScanner_conn")) {
      const cnn: any = getCookie("sScanner_conn");
      setConn(cnn);
    } else {
      push("/");
    }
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
        <CardContent sx={{ marginTop: -10 }}>
          <Container component="main" maxWidth="xs">
            <CssBaseline />
            <Box
              sx={{
                marginTop: 8,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
                <LockOutlinedIcon />
              </Avatar>
              <Typography component="h1" variant="h5">
                Sign in
              </Typography>
              <Box component="form" noValidate sx={{ mt: 1 }}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="username"
                  label="UserName"
                  name="username"
                  inputRef={username}
                  autoFocus
                />
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  id="password"
                  inputRef={password}
                />
                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 3, mb: 2 }}
                  onClick={() => {
                    handleLogin();
                  }}
                >
                  Sign In
                </Button>
              </Box>
            </Box>
            <Copyright sx={{ mt: 8, mb: 4 }} />
          </Container>
        </CardContent>
      </Card>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Sign In Failed.
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Your signin failed.Please try again.
            </Typography>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: 2,
              }}
            >
              <ColorButton5
                variant="contained"
                startIcon={<DoNotDisturbIcon />}
                onClick={() => {
                  handleClose();
                }}
                sx={{
                  margin: 2,
                  padding: 2,
                  height: 30,
                  width: 100,
                  marginTop: 5,
                }}
              >
                close
              </ColorButton5>
            </div>
          </Box>
        </Fade>
      </Modal>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openAlert}
        onClose={handleCloseAlert}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openAlert}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              <WarningIcon />
              &nbsp;sScanner Alert.
            </Typography>
            <Typography
              id="transition-modal-description"
              sx={{ mt: 2 }}
              color="red"
            >
              {msgAlert}
            </Typography>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: 2,
              }}
            >
              <ColorButton5
                variant="contained"
                startIcon={<DoNotDisturbIcon />}
                onClick={() => {
                  handleCloseAlert();
                }}
                sx={{
                  margin: 2,
                  padding: 2,
                  height: 30,
                  width: 100,
                  marginTop: 5,
                }}
              >
                close
              </ColorButton5>
            </div>
          </Box>
        </Fade>
      </Modal>
      <Snackbar open={openSN} autoHideDuration={6000} onClose={handleCloseSN}>
        <Alert
          onClose={handleCloseSN}
          severity={snStyle === "success" ? "success" : "error"}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {msgSN}
        </Alert>
      </Snackbar>
    </div>
  );
}
