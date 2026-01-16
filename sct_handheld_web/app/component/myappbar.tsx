"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";

import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";

//import { useCookies } from "react-cookie";
//import { useCookies } from "next-client-cookies";
import { useEffect } from "react";

import GetAppIcon from "@mui/icons-material/GetApp";
//import MenuIcon from "@mui/icons-material/Menu";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import MoveUpIcon from "@mui/icons-material/MoveUp";
import BeenhereIcon from "@mui/icons-material/Beenhere";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import HomeIcon from "@mui/icons-material/Home";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ContentPasteSearchIcon from "@mui/icons-material/ContentPasteSearch";
import AddShoppingCart from "@mui/icons-material/AddShoppingCart";
import { useRouter } from "next/navigation";

import Router from "next/router";
import { useState } from "react";

import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import DoneIcon from "@mui/icons-material/Done";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import Button, { ButtonProps } from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { blue, red, grey, orange, indigo } from "@mui/material/colors";

import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";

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

export default function MyAppBar() {
  const [auth, setAuth] = React.useState(true);
  const [pagename, setPagename]: any = React.useState({});
  const [pageIcon, setPageIcon] = React.useState("");
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [anchorE2, setAnchorE2] = React.useState<null | HTMLElement>(null);
  //const [cookies, setCookie, removeCookie] = useCookies(["page_name"]);

  const [showMenu1, setShowMenu1] = useState(false);
  const [showMenu2, setShowMenu2] = useState(false);
  const [showMenu3, setShowMenu3] = useState(false);
  const [showMenu4, setShowMenu4] = useState(false);
  const [showMenu5, setShowMenu5] = useState(false);
  const [showMenu6, setShowMenu6] = useState(false);
  //const { data: session, status } = useSession();
  const [getState, setGetState] = useState(false);
  //const cookies = useCookies();
  const [user, setUser] = useState("");

  const [j, setJ]: any = useState({});

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose2 = () => {
    setOpen(false);
    setAnchorEl(null);
    setAnchorE2(null);
  };
  //let session_json: any = "";

  //const pgn: any;
  //let getUserfromLocalStorage:any =  null;

  useEffect(() => {
    if (hasCookie("session")) {
      let session_json: any = "";
      session_json = getCookie("session");
      console.log("session_json :: ", session_json);
      setJ(JSON.parse(session_json));
    }
    //session_json = cookies.get("session");
    if (hasCookie("page_name")) {
      console.log("page name ::", getCookie("page_name"));
      let pgn: any = "";
      pgn = getCookie("page_name");
      setPagename(pgn);
      if (pgn) {
        if (pgn == "รับสินค้า") setPageIcon("GetAppIcon");
        if (pgn == "จัดส่งสินค้า") setPageIcon("LocalShippingIcon");
        if (pgn == "ตรวจนับสินค้า") setPageIcon("HourglassBottomIcon");
        if (pgn == "โอนย้ายคลังสินค้า") setPageIcon("MoveUpIcon");
        if (pgn == "ตรวจสอบสถานะสินค้า") {
          setPageIcon("BeenhereIcon");
          setPagename("ตรวจสอบสถานะ");
        }
        // if (pgn == "Po ") setPageIcon("AddShoppingCart");
        if (pgn == "ค้นหาข้อมูลสินค้า") {
          setPageIcon("ContentPasteSearchIcon");
          setPagename("ค้นหาข้อมูลสินค้า");
        }
        
        //ContentPasteSearchIcon
      }
    }

    //console.log('super');
    //setPagename("test");

    /* if (cookies.page_name === "Setting") setPageIcon("SettingsIcon");
    setGetState(true); */
    /* if (!session) {
      push("/");
    } */
  }, []);

  /* const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAuth(event.target.checked);
  }; */
  const { push } = useRouter();
  const [menuState, setMenuState] = useState([]);
  //const { data: session } = useSession();

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenu2 = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorE2(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCloseEl2 = () => {
    setAnchorE2(null);
  };

  if (j.login) {
    if (!user) {
      console.log("j :: ", j);
      setUser(j.username);
      console.log("login :: ", j.login);
    }
    if (menuState.length == 0) {
      console.log("menus :: ", j.menus);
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
  }

  /* if (cookies.get("page_name") != pagename && pagename != "") {
    console.log("page name ::", cookies.get("page_name"));
    pgn = cookies.get("page_name");
    setPagename(pgn);
    if (pgn) {
      if (pgn == "รับสินค้า") setPageIcon("GetAppIcon");
      if (pgn == "จัดส่งสินค้า") setPageIcon("LocalShippingIcon");
      if (pgn == "ตรวจนับสินค้า") setPageIcon("HourglassBottomIcon");
      if (pgn == "โอนย้ายคลังสินค้า") setPageIcon("MoveUpIcon");
      if (pgn == "ตรวจสอบสถานะสินค้า") {
        setPageIcon("BeenhereIcon");
        setPagename("ตรวจสอบสถานะ");
      }
    }
  } */
  return (
    <Box sx={{ flexGrow: 1 }}>
      {j.login && (
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
              onClick={handleMenu}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              //variant="h7"
              component="div"
              sx={{ flexGrow: 1, margin: "auto" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyItems: "center",
                }}
              >
                <div style={{ marginTop: 2 }}>
                  {pageIcon === "GetAppIcon" ? <GetAppIcon /> : ""}
                  {pageIcon === "LocalShippingIcon" ? (
                    <LocalShippingIcon />
                  ) : (
                    ""
                  )}
                  {pageIcon === "HourglassBottomIcon" ? (
                    <HourglassBottomIcon />
                  ) : (
                    ""
                  )}
                  {pageIcon === "MoveUpIcon" ? <MoveUpIcon /> : ""}
                  {pageIcon === "BeenhereIcon" ? <BeenhereIcon /> : ""}
                  {/* {pageIcon === "SettingsIcon" ? <SettingsIcon /> : ""} */}
                  {pageIcon === "ItemSearch" ? <ContentPasteSearchIcon /> : ""}
                  {pageIcon === "AddShoppingCart"?<AddShoppingCart/>:""}
                </div>
                &nbsp;&nbsp;
                <div style={{ marginTop: 2 }}>
                  {getCookie("page_name") === "ตรวจสอบสถานะสินค้า"
                    ? "สถานะสินค้า"
                    : getCookie("page_name") === "โอนย้ายคลังสินค้า"
                    ? "โอนย้ายคลัง"
                    : getCookie("page_name")}
                </div>
              </div>
            </Typography>
            <div>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu2}
                color="inherit"
              >
                <AccountCircle style={{ marginBottom: 2 }} />
                <div style={{ marginTop: 5, marginLeft: 5 }}>
                  <h6> | {user}</h6>
                </div>
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorE2}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorE2)}
                onClose={handleCloseEl2}
              >
                <MenuItem onClick={handleOpen}>
                  <LogoutIcon />
                  &nbsp;&nbsp;Sign Out
                </MenuItem>
              </Menu>
            </div>
            <div>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null);
                    //setCookie("page_name", "");
                    setCookie("page_name", "");
                    push("/");
                  }}
                >
                  <HomeIcon />
                  &nbsp;&nbsp;Home
                </MenuItem>
                {showMenu1 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "รับสินค้า");
                      setPageIcon("GetAppIcon");
                      setCookie("page_name", "รับสินค้า");
                      push("/pages/GoodsResceipt");
                      setAnchorEl(null);
                    }}
                  >
                    <GetAppIcon />
                    &nbsp;&nbsp;รับสินค้า
                  </MenuItem>
                )}
                {showMenu2 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "จัดส่งสินค้า");
                      setPageIcon("LocalShippingIcon");
                      setCookie("page_name", "จัดส่งสินค้า");
                      push("/pages/Delivery");
                      setAnchorEl(null);
                    }}
                  >
                    <LocalShippingIcon />
                    &nbsp;&nbsp;จัดส่งสินค้า
                  </MenuItem>
                )}
                {showMenu3 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "ตรวจนับสินค้า");
                      setPageIcon("HourglassBottomIcon");
                      setCookie("page_name", "ตรวจนับสินค้า");
                      push("/pages/Stockcount");
                      setAnchorEl(null);
                    }}
                  >
                    <HourglassBottomIcon />
                    &nbsp;&nbsp;ตรวจนับสินค้า
                  </MenuItem>
                )}
                {showMenu4 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "โอนย้ายคลังสินค้า");
                      setPageIcon("MoveUpIcon");
                      setCookie("page_name", "โอนย้ายคลังสินค้า");
                      push("/pages/StockTransfer");
                      setAnchorEl(null);
                    }}
                  >
                    <MoveUpIcon />
                    &nbsp;&nbsp;โอนย้ายคลังสินค้า
                  </MenuItem>
                )}
                {showMenu5 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "ตรวจสอบสถานะสินค้า");
                      setPageIcon("BeenhereIcon");
                      setCookie("page_name", "ตรวจสอบสถานะสินค้า");
                      push("/pages/StockOnHand");
                      setAnchorEl(null);
                    }}
                  >
                    <BeenhereIcon />
                    &nbsp;&nbsp;ตรวจสอบสถานะสินค้า
                  </MenuItem>
                )}
                {showMenu6 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "Setting");
                      setPageIcon("ContentPasteSearchIcon");
                      setCookie("page_name", "ค้นหาข้อมูลสินค้า");
                      push("/pages/ItemSearch");
                      setAnchorEl(null);
                    }}
                  >
                    <ContentPasteSearchIcon />
                    &nbsp;&nbsp;ค้นหาข้อมูลสินค้า
                  </MenuItem>
                )}
                  {showMenu6 && (
                  <MenuItem
                    onClick={() => {
                      //setCookie("page_name", "Setting");
                      setPageIcon("AddShoppingCart");
                      setCookie("page_name", "Po รับสินค้า");
                      push("/pages/Po");
                      setAnchorEl(null);
                    }}
                  >
                    {/* <ContentPasteSearchIcon /> */}
                    <AddShoppingCart/>
                    &nbsp;&nbsp;PO รับสินค้า
                  </MenuItem>
                )}
                <MenuItem
                  onClick={() => {
                    //signOut({ callbackUrl: "/" });
                    /* signOut();
                  setAnchorEl(null);
                  push("/");
                  setCookie("page_name", ""); */
                    handleOpen();
                  }}
                >
                  <LogoutIcon />
                  &nbsp;&nbsp;Sign Out
                </MenuItem>

              </Menu>
            </div>
          </Toolbar>
        </AppBar>
      )}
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
                  handleClose2();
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
    </Box>
  );
}
