"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button, { ButtonProps } from "@mui/material/Button";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";

//icons-material
//import DeleteIcon from "@mui/icons-material/Delete";
import GetAppIcon from "@mui/icons-material/GetApp";
//import MenuIcon from "@mui/icons-material/Menu";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import MoveUpIcon from "@mui/icons-material/MoveUp";
import BeenhereIcon from "@mui/icons-material/Beenhere";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsEthernetIcon from "@mui/icons-material/SettingsEthernet";

import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import { blue, red, grey, orange, indigo, green } from "@mui/material/colors";

//import { Router } from "next/router";
import { useRouter } from "next/navigation";

//import { useCookies } from "react-cookie";
import { useEffect, useRef, useState } from "react";



//import { Hidden } from "@mui/material";

import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import DoneIcon from "@mui/icons-material/Done";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import CircularProgress from "@mui/material/CircularProgress/CircularProgress";
import TextField from "@mui/material/TextField";

//import { useCookies } from "react-cookie";

//import { cookies } from 'next/headers'
//import { useCookies } from "next-client-cookies";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import SaveIcon from "@mui/icons-material/Save";
import WarningIcon from "@mui/icons-material/Warning";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import axios from "axios";
import { colors } from "@mui/material";
import AddShoppingCart from '@mui/icons-material/AddShoppingCart';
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

const ColorButton = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(blue[500]),
  backgroundColor: blue[500],
  "&:hover": {
    backgroundColor: blue[700],
  },
  width: "100%",
  height: 50,
}));

const ColorButton2 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(red[500]),
  backgroundColor: red[500],
  "&:hover": {
    backgroundColor: red[700],
  },
  width: "100%",
}));

const ColorButton3 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(orange[500]),
  backgroundColor: orange[500],
  "&:hover": {
    backgroundColor: orange[700],
  },
  width: "100%",
  height: 50,
}));

const ColorButton4 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(indigo[500]),
  backgroundColor: indigo[500],
  "&:hover": {
    backgroundColor: indigo[700],
  },
  width: "100%",
  height: 50,
}));

const ColorButton5 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(grey[500]),
  backgroundColor: grey[500],
  "&:hover": {
    backgroundColor: grey[700],
  },
  width: "100%",
  height: 50,
}));

export default function Page() {
  /* const [cookies, setCookie, removeCookie] = useCookies([
    "session",
  ]); */
  //const cookies = useCookies();
  const [menuState, setMenuState] = useState([]);
  const [getState, setGetState] = useState(false);
  const [showMenu1, setShowMenu1] = useState(false);
  const [showMenu2, setShowMenu2] = useState(false);
  const [showMenu3, setShowMenu3] = useState(false);
  const [showMenu4, setShowMenu4] = useState(false);
  const [showMenu5, setShowMenu5] = useState(false);
  const [showMenu6, setShowMenu6] = useState(false);
  //const [cookies_login_msg, setCookie_login_msg, removeCookie_login_msg] = useCookies(["login_msg"]);
  //const { data: session, status } = useSession();
  const { push } = useRouter();

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [loading, setLoading] = React.useState(false);
  const handleOpen2 = () => setLoading(true);
  const handleClose2 = () => setLoading(false);

  const [openConfirm, setOpenConfirm] = React.useState(false);
  const handleOpenConfirm = () => setOpenConfirm(true);
  const handleCloseConfirm = () => {
    //handleStop();
    setOpenConfirm(false);
  };

  const [openSetting, setOpenSetting] = React.useState(false);
  const handleOpenSetting = () => setOpenSetting(true);
  const handleCloseSetting = () => {
    //handleStop();
    setOpenSetting(false);
  };

  const [adm_password, setAdm_password] = React.useState("");
  const [isAdmin, setIsAdmin] = React.useState("");

  const handlePasswordChange = (e: any) => {
    //console.log(e.target.value);
    setAdm_password(e.target.value);
  };

  const [conn, setConn] = React.useState("");
  const handleConnChange = (e: any) => {
    //console.log(e.target.value);
    setConn(e.target.value);
  };

  const [openAlert, setOpenAlert] = useState(false);
  const [msgAlert, setMsgAlert] = useState("");
  const handleCloseAlert = () => {
    //handleStop();
    setOpenAlert(false);
  };

  const [openAlert2, setOpenAlert2] = useState(false);
  const [msgAlert2, setMsgAlert2] = useState("");
  const handleCloseAlert2 = () => {
    //handleStop();
    setOpenAlert2(false);
  };

  const handleOpenAlert2 = () => {
    //handleStop();
    setOpenAlert(true);
  };

  const handleOpenAlert = () => {
    //handleStop();
    setOpenAlert(true);
  };

  const [isConnTested, SetIsConnTested] = useState(false);

  const apiEndpoint = process.env.BASE_URL + "/";
  const connTesting = () => {
    setLoading(true);
    console.log("testing...");
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        endpoint: conn,
      },
      data: {},
    };
    axios
      .request(config)
      .then(function (response) {
        console.log("data :: " + JSON.stringify(response.data));
        if (JSON.stringify(response.data) != null && response.data.success) {
          console.log("conn success");
          SetIsConnTested(true);
          setMsgAlert2("เชือมต่อสำเร็จ");
          setOpenAlert2(true);
        } else {
          console.log("conn error");
          SetIsConnTested(false);
          setMsgAlert("ไม่สามารถเชือมต่อได้");
          setOpenAlert(true);
          if (hasCookie("sScanner_conn")) deleteCookie("sScanner_conn");
        }
        setLoading(false);
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        SetIsConnTested(false);
        setMsgAlert("ไม่สามารถเชือมต่อได้");
        setOpenAlert(true);
      });
  };

  const [session, setSession] = useState({});

  //let getUserfromLocalStorage:any =  null;
  const [user, setUser] = useState("");
  const [j, setJ]: any = useState({});

  const goPage = (pagename: string) => {
    console.log("pagename :: ", pagename);
    if (pagename == "รับสินค้า") {
      /* cookies.set(
        "pagename",
        JSON.stringify({
          pagename:"รับสินค้า",
        })
      ); 
      cookies.set("page_name", "รับสินค้า");*/
      setCookie(
        "pagename",
        JSON.stringify({
          pagename: "รับสินค้า",
        })
      );
      setCookie("page_name", "รับสินค้า");
      console.log("page name ::", getCookie("page_name"));
      push("/pages/GoodsResceipt");
    }
  };

  /* const logoutTimerIdRef:any = useRef(null);

  const logoutUser = () => {
    alert("r u ok?");
  } */

  //let pending = false;

  useEffect(() => {
    setGetState(true);
    deleteCookie("sScanner_conn");
    if (hasCookie("sScanner_conn")) {
      const cnn: any = getCookie("sScanner_conn");
      setConn(cnn);
    } else {
      setCookie("sScanner_conn",process.env.BASE_ENDPOINT);
      const cnn: any = process.env.BASE_ENDPOINT;
      setConn(cnn);
    }

    console.log('conn :: ' + getCookie("sScanner_conn"));

    //console.log('conn :: ' + )

    if (getCookie("session")) {
      let session_json: any = "";
      session_json = getCookie("session");
      //console.log("session_json :: ", session_json);
      setJ(JSON.parse(session_json));
    }

   /*  const handleTabClose = (event: BeforeUnloadEvent) => {
      window.open("http://localhost:3001/pages/auth/signout");
      //push("/pages/auth/signout");
    };

    window.addEventListener('beforeunload', handleTabClose);

    return () => {
      window.removeEventListener('beforeunload', handleTabClose);
    }; */

    //console.log("window.innerHeight", window.innerHeight);

    /* const autoLogout = () => {
      if (document.visibilityState === 'hidden') {
        const timeOutId = window.setTimeout(logoutUser, 5 * 60 * 1000);
        logoutTimerIdRef.current = timeOutId;
        console.log()
      } else {
        window.clearTimeout(logoutTimerIdRef.current);
      }
    };
  
    document.addEventListener('visibilitychange', autoLogout);
  
    return () => {
      document.removeEventListener('visibilitychange', autoLogout);
    }; */

    window.addEventListener('beforeunload', handleLogout);

    return () => {
      window.removeEventListener('beforeunload', handleLogout);
    };
    
  }, []);

  const handleLogout = () => {
    console.log('test closed');
  };

  /* const handler = useCallback(
    (event: BeforeUnloadEvent) => {
      const finalEnabled = typeof enabled === 'function' ? enabled() : true;

      if (!finalEnabled) {
        return;
      }

      event.preventDefault();

      if (message) {
        event.returnValue = message;
      }

      return message;
    },
    [enabled, message]
  ); */

/*   useBeforeUnload(() => {

    return true;
  }, "You're leaving the page, you sure about that?"); */

  if (j.login) {
    const uname: any = j.username?.toString();
    const menus: any = j.menus?.toString();
    //console.log("name :: " + uname);
    console.log("menu :: " + menus);

    if (!user) {
      //console.log("j :: ", j);
      setUser(j.username);
      //console.log("login :: ", j.login);
    }
    //console.log("MenuState 0:: ", menuState[0]);
    //console.log("showMenu1:: ", showMenu1);
    if (menuState.length == 0) {
      //console.log("menus :: ", j.menus);
      setMenuState(j.menus);
    }

    if (menuState[0] && !showMenu1) {
      setShowMenu1(true);
    }
    if (menuState[1] && !showMenu2) {
      setShowMenu2(true);
    }
    if (menuState[2] && !showMenu3) {
      setShowMenu3(true);
    }
    if (menuState[3] && !showMenu4) {
      setShowMenu4(true);
    }
    if (menuState[4] && !showMenu5) {
      setShowMenu5(true);
    }
    if (menuState[5] && !showMenu6) {
      setShowMenu6(true);
    }

    return (
      <div className="border-menu">
        <Card
          sx={{ minWidth: 275, maxWidth: 500, margin: "auto", marginTop: 0 }}
          variant="outlined"
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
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
          <CardContent>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                justifyItems: "center",
                marginTop: -20,
                color: "#4F5ABB",
              }}
            >
              <AccountCircleIcon /> <h3> : {user}</h3>
            </div>
          </CardContent>
          {/* <CardContent>
            <div style={{ color: "white" ,display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                justifyItems: "center",
                marginTop: -15,
                border:"1px solid green",
                borderRadius:"10px",
                backgroundColor:"green"
                }}>
              <h5 style={{margin:0, padding:0}}>{conn ? "connection :: " + conn : ""}</h5>
            </div>
          </CardContent> */}
          <CardContent>
            <Stack spacing={2} direction="column">
              {showMenu1 && (
                <ColorButton
                  variant="contained"
                  startIcon={<GetAppIcon />}
                  onClick={() => {
                    //goPage("รับสินค้า");
                    /* cookies.set(
                      "pagename",
                      JSON.stringify({
                        pagename:"รับสินค้า",
                      })
                    ); */
                    setCookie("page_name", "รับสินค้า");
                    push("/pages/GoodsResceipt");
                  }}

                  //hidden={menuState[0] == "1" ? false : true}
                >
                  Scan รับสินค้า
                </ColorButton>
              )}
              {showMenu2 && (
                <ColorButton
                  variant="contained"
                  startIcon={<LocalShippingIcon />}
                  onClick={() => {
                    setCookie("page_name", "จัดส่งสินค้า");
                    push("/pages/Delivery");
                  }}
                >
                  Scan จัดส่งสินค้า
                </ColorButton>
              )}
              {showMenu3 && (
                <ColorButton
                  variant="contained"
                  startIcon={<HourglassBottomIcon />}
                  onClick={() => {
                    setCookie("page_name", "ตรวจนับสินค้า");
                    push("/pages/Stockcount");
                  }}
                >
                  Scan ตรวจนับสินค้า
                </ColorButton>
              )}
              {showMenu4 && (
                <ColorButton
                  variant="contained"
                  startIcon={<MoveUpIcon />}
                  onClick={() => {
                    setCookie("page_name", "โอนย้ายคลังสินค้า");
                    push("/pages/StockTransfer");
                  }}
                >
                  Scan โอนย้ายคลังสินค้า
                </ColorButton>
              )}
              {showMenu5 && (
                <ColorButton
                  variant="contained"
                  startIcon={<BeenhereIcon />}
                  onClick={() => {
                    setCookie("page_name", "ตรวจสอบสถานะสินค้า");
                    push("/pages/StockOnHand");
                  }}
                >
                  Scan ตรวจสอบสถานะสินค้า
                </ColorButton>
              )}
              {showMenu6 && (
                <ColorButton
                  variant="contained"
                  startIcon={<BeenhereIcon />}
                  onClick={() => {
                    setCookie("page_name", "ค้นหาข้อมูลสินค้า");
                    push("/pages/ItemSearch");
                  }}
                >
                  ค้นหาข้อมูลสินค้า
                </ColorButton>
              )}
               {showMenu6 && (
                
                <ColorButton
                  variant="contained"
                  startIcon={<AddShoppingCart />}
                  onClick={() => {
                    setCookie("page_name", "Po รับสินค้า");
                    push("/pages/Po");
                  }}
                >
                  PO รับสินค้า
                </ColorButton>
              )}
            </Stack>
          </CardContent>
          <CardContent sx={{ marginTop: 0 }}>
            <Stack spacing={5} direction="column">
              <ColorButton2
                variant="contained"
                startIcon={<LogoutIcon />}
                onClick={() => {
                  //push("/auth/signout");
                  handleOpen();
                }}
              >
                SignOut
              </ColorButton2>
            </Stack>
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
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="h1"
              >
                Signout Confirm
              </Typography>
              <Typography id="transition-modal-description" sx={{ mt: 2 }}>
                Do you want to SignOut?
              </Typography>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: 2,
                }}
              >
                <ColorButton2
                  variant="contained"
                  startIcon={<DoneIcon />}
                  onClick={() => {
                    push("/pages/auth/signout");
                  }}
                  sx={{
                    margin: 2,
                    padding: 2,
                    height: 30,
                    width: 100,
                    marginTop: 5,
                  }}
                >
                  Yes
                </ColorButton2>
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
                  No
                </ColorButton5>
              </div>
            </Box>
          </Fade>
        </Modal>
      </div>
    );
  } else {
    return (
      <div className="border-menu">
        <Card
          sx={{ minWidth: 275, maxWidth: 500, margin: "auto", marginTop: 0 }}
          variant="outlined"
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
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
             {/* <div style={{ color: "white" ,display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                justifyItems: "center",
                marginTop: 0,
                border:"1px solid green",
                borderRadius:"10px",
                backgroundColor:"green",
                width:"100%"
                }}>
              <h5 style={{margin:0, padding:0}}>{conn ? "connection :: " + conn : ""}</h5>
            </div> */}
          </CardContent>
          <CardContent sx={{ marginTop: 5 }}>
            <Stack spacing={5} direction="column">
              {/* <ColorButton3
                variant="contained"
                startIcon={<SettingsIcon />}
                onClick={() => {
                  //setCookie("page_name", "Setting");
                  //push("/pages/system_setting");
                  setAdm_password("");
                  setOpenConfirm(true);
                }}
              >
                Setting
              </ColorButton3> */}

              <ColorButton4
                variant="contained"
                startIcon={<LoginIcon />}
                onClick={() => {
                  if (
                    hasCookie("sScanner_conn") &&
                    getCookie("sScanner_conn") != ""
                  )
                    push("/pages/auth/signin");
                  else {
                    setMsgAlert("กรุณาตั้งค่า EndPoint ก่อนใช้งาน");
                    setOpenAlert(true);
                  }
                }}
              >
                SignIn
              </ColorButton4>
            </Stack>
          </CardContent>
        </Card>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={loading}
          //onClose={handleClose2}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={loading}>
            <Box sx={style}>
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="span"
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                }}
              >
                Loading...
              </Typography>
              <Typography
                id="transition-modal-description"
                sx={{ mt: 2 }}
                component="span"
              >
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
                </Box>
              </Typography>
            </Box>
          </Fade>
        </Modal>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={openConfirm}
          onClose={handleCloseConfirm}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={openConfirm}>
            <Box sx={style}>
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="span"
              >
                !!! Please insert admin password.
              </Typography>
              <Typography
                id="transition-modal-description"
                sx={{ mt: 2 }}
                component="span"
              >
                <div>
                  <TextField
                    type="password"
                    margin="normal"
                    required
                    fullWidth
                    id="password"
                    label="Admin password"
                    name="password"
                    //inputRef={item_code}
                    autoFocus
                    size="small"
                    sx={{ flex: 5, marginTop: 3 }}
                    inputProps={{
                      style: {
                        height: "20px",
                      },
                    }}
                    value={adm_password}
                    onChange={handlePasswordChange}
                  />
                </div>
              </Typography>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: 2,
                }}
              >
                <ColorButton2
                  variant="contained"
                  startIcon={<DoneIcon />}
                  onClick={() => {
                    if (adm_password === "SscannerADM") {
                      if (getCookie("sScanner_conn")) {
                        const cnn: any = getCookie("sScanner_conn")?.toString();
                        setConn(cnn);
                      }
                      setOpenSetting(true);
                    } else {
                      setMsgAlert(
                        "รหัสผ่านไม่ถูกต้อง ไม่สามารถเข้าเมนูการตั้งค่าได้"
                      );
                      setOpenAlert(true);
                    }
                    handleCloseConfirm();
                  }}
                  sx={{
                    margin: 2,
                    padding: 2,
                    height: 30,
                    width: 100,
                    marginTop: 5,
                  }}
                >
                  OK
                </ColorButton2>
                <ColorButton5
                  variant="contained"
                  startIcon={<DoNotDisturbIcon />}
                  onClick={() => {
                    handleCloseConfirm();
                  }}
                  sx={{
                    margin: 2,
                    padding: 2,
                    height: 30,
                    width: 100,
                    marginTop: 5,
                  }}
                >
                  Cancel
                </ColorButton5>
              </div>
            </Box>
          </Fade>
        </Modal>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={openSetting}
          onClose={handleCloseSetting}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={openSetting}>
            <Box sx={style}>
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="span"
              >
                การตั้งค่า
              </Typography>
              <Typography
                id="transition-modal-description"
                sx={{ mt: 1 }}
                component="span"
              >
                <div>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="connstr"
                    label="Connection String"
                    name="connstr"
                    //inputRef={item_code}
                    autoFocus
                    size="small"
                    sx={{ flex: 5, marginTop: 3 }}
                    inputProps={{
                      style: {
                        height: "15px",
                      },
                    }}
                    value={conn}
                    onChange={handleConnChange}
                  />
                </div>
              </Typography>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: 2,
                }}
              >
                <ColorButton
                  variant="contained"
                  startIcon={<SettingsEthernetIcon />}
                  onClick={() => {
                    //setCookie('sScanner_conn',conn)
                    //handleCloseSetting();
                    connTesting();
                  }}
                  sx={{
                    margin: 1,
                    padding: 0,
                    height: 30,
                    width: 120,
                    marginTop: 5,
                  }}
                >
                  test
                </ColorButton>
                <ColorButton2
                  variant="contained"
                  startIcon={<DoneIcon />}
                  onClick={() => {
                    if (isConnTested) {
                      console.log("conn saved.");
                      setCookie("sScanner_conn", conn);
                    } else {
                      console.log("conn not save.");
                      if (hasCookie("sScanner_conn"))
                        deleteCookie("sScanner_conn");
                    }
                    handleCloseSetting();
                  }}
                  sx={{
                    margin: 1,
                    padding: 0,
                    height: 30,
                    width: 120,
                    marginTop: 5,
                  }}
                  disabled={!isConnTested}
                >
                  OK
                </ColorButton2>
                <ColorButton5
                  variant="contained"
                  startIcon={<DoNotDisturbIcon />}
                  onClick={() => {
                    handleCloseSetting();
                  }}
                  sx={{
                    margin: 1,
                    padding: 0,
                    height: 30,
                    width: 120,
                    marginTop: 5,
                  }}
                >
                  Close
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
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="h1"
              >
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

        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={openAlert2}
          onClose={handleCloseAlert2}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={openAlert2}>
            <Box sx={style}>
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="span"
                color={green}
              >
                &nbsp;sScanner
              </Typography>
              <Typography
                id="transition-modal-description"
                sx={{ mt: 2 }}
                color="green"
              >
                <DoneIcon />
                &nbsp;{msgAlert2}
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
                    handleCloseAlert2();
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
      </div>
    );
  }
}
