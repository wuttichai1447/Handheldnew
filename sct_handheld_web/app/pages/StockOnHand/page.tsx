"use client";

import Scanner, {
  handleClickAdvanced,
  handleStop,
} from "../../component/qrreader";
import { StrictMode, useEffect, useRef, useState } from "react";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import DoneIcon from "@mui/icons-material/Done";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import CircularProgress from "@mui/material/CircularProgress/CircularProgress";
import Typography from "@mui/material/Typography";
import Button, { ButtonProps } from "@mui/material/Button";
//import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import React from "react";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";

import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import axios from "axios";

import {
  DataGrid,
  GridColDef,
  GridColumnHeaderParams,
  GridRowsProp,
} from "@mui/x-data-grid";

import { darken, lighten, styled } from "@mui/material/styles";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import SaveIcon from "@mui/icons-material/Save";
import NotInterestedIcon from "@mui/icons-material/NotInterested";
import SendIcon from "@mui/icons-material/Send";
import WarningIcon from "@mui/icons-material/Warning";

//import { useCookies } from "next-client-cookies";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
import { useRouter } from "next/navigation";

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
const style2 = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 200,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

const apiEndpoint = process.env.BASE_URL + "/StockOnHand";

const ColorButton5 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(grey[500]),
  backgroundColor: grey[500],
  "&:hover": {
    backgroundColor: grey[700],
  },
  width: "100%",
  height: 50,
}));

const StyledGridOverlay = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  "& .ant-empty-img-1": {
    fill: theme.palette.mode === "light" ? "#aeb8c2" : "#262626",
  },
  "& .ant-empty-img-2": {
    fill: theme.palette.mode === "light" ? "#f5f5f7" : "#595959",
  },
  "& .ant-empty-img-3": {
    fill: theme.palette.mode === "light" ? "#dce0e6" : "#434343",
  },
  "& .ant-empty-img-4": {
    fill: theme.palette.mode === "light" ? "#fff" : "#1c1c1c",
  },
  "& .ant-empty-img-5": {
    fillOpacity: theme.palette.mode === "light" ? "0.8" : "0.08",
    fill: theme.palette.mode === "light" ? "#f5f5f5" : "#fff",
  },
}));

function CustomNoRowsOverlay() {
  return (
    <StyledGridOverlay>
      <svg
        style={{ flexShrink: 0 }}
        width="240"
        height="200"
        viewBox="0 0 184 152"
        aria-hidden
        focusable="false"
      >
        <g fill="none" fillRule="evenodd">
          <g transform="translate(24 31.67)">
            <ellipse
              className="ant-empty-img-5"
              cx="67.797"
              cy="106.89"
              rx="67.797"
              ry="12.668"
            />
            <path
              className="ant-empty-img-1"
              d="M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z"
            />
            <path
              className="ant-empty-img-2"
              d="M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z"
            />
            <path
              className="ant-empty-img-3"
              d="M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z"
            />
          </g>
          <path
            className="ant-empty-img-3"
            d="M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z"
          />
          <g className="ant-empty-img-4" transform="translate(149.65 15.383)">
            <ellipse cx="20.654" cy="3.167" rx="2.849" ry="2.815" />
            <path d="M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z" />
          </g>
        </g>
      </svg>
      <Box sx={{ mt: 1 }}>No Rows</Box>
    </StyledGridOverlay>
  );
}

export default function Page(props: any) {
  const [user, setUser] = useState("");
  const [j, setJ]: any = useState({});
  //let session_json: any = "";
  //const cookies = useCookies();
  //let getUserfromLocalStorage:any = null;
  let mydata: GridRowsProp[] = [];

  const [conn, setConn] = React.useState("");
  const { push } = useRouter();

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

  const [showData, setShowData] = useState(false);
  const [decodedResults, setDecodedResults] = useState([]);
  const [qrcode, setQrCode] = useState("");
  const [name, setName] = useState("");
  const [totalqty, setTotalQty] = useState("");
  const [data, setData] = useState([]);
  const onNewScanResult = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults(decodedResult);
    setQrCode(decodedResult.result.text);
    handleClose();
    getStock(decodedResult.result.text);
  };

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    handleStop();
    setOpen(false);
  };

  const handleCloseLoading = () => {
    setLoading(false);
  };

  const handleQrChange = (e: any) => {
    console.log(e.target.value);
    setQrCode(e.target.value);
  };

  const item_code = useRef<HTMLInputElement>(null);
  const item_name = useRef<HTMLInputElement>(null);
  const qty = useRef<HTMLInputElement>(null);

  const getStock = (code: string) => {
    setLoading(true);
    setShowData(false);
    setName("");
    setTotalQty("");
    setData([]);
    let data = {
      usercode: code,
    };
    console.log("check data :: ", data);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Check",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: getCookie("sScanner_conn"),
      },
      data: data,
    };
    axios
      .request(config)
      .then(function (response) {
        console.log("data :: " + JSON.stringify(response.data));
        if (response.data.data && response.data.data.length > 0)
          setLoading(false);
        setName(response.data.data[0].itemName);
        setTotalQty(
          (response.data.data[0].stockBalance).toLocaleString('en-us', {minimumFractionDigits: 2}) + " " + response.data.data[0].unit
        );
        //mydata = response.data[0].onHands;
        if (
          response.data.data[0].onHands &&
          response.data.data[0].onHands.length > 0
        ) {
          setData(response.data.data[0].onHands);
          //response.data[0].onHands;
        }

        setShowData(true);
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  useEffect(() => {
    /* if (hasCookie("sScanner_conn")) {
      const cnn: any = getCookie("sScanner_conn");
      setConn(cnn);
    } else {
      push("/");
    } */
    if (hasCookie("session")) {
      let session_json: any = "";
      session_json = getCookie("session");
      console.log("session_json :: ", session_json);
      setJ(JSON.parse(session_json));
    }
  }, []);

  const columns: GridColDef[] = [
    {
      field: "location",
      headerName: "Bin Location",
      width: 130,
      align: "center",
      /* renderHeader: (params: GridColumnHeaderParams) => (
        <strong>
          {'Bin Location '}
          <span role="img" aria-label="enjoy">
            🎂
          </span>
        </strong>
      ), */
    },
    {
      field: "batchNum",
      headerName: "Batch No.",
      width: 120,
      align: "center",
    },
    {
      field: "quantity",
      headerName: "Bal. Qty",
      width: 120,
      align: "center",
    },
    {
      field: "expireDate",
      headerName: "Exp. Date",
      width: 120,
      align: "center",
    },
  ];

  /* if (j.login) {
    if (!user) {
      console.log("j :: ", j);
      setUser(j.username);
      console.log("login :: ", j.login);
    }
  } */
  return (
    <div className="border-menu">
      <Card
        sx={{
          minWidth: 275,
          maxWidth: 500,
          margin: "auto",
          marginTop: 0,
          height: 150,
        }}
        variant="outlined"
      >
        <CardContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box component="form" noValidate sx={{ mt: 0 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <TextField
                margin="normal"
                required
                fullWidth
                id="barcode"
                label="QrCode"
                name="barcode"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ flex: 5, marginTop: 0 }}
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                value={qrcode}
                onChange={handleQrChange}
                onKeyDown={async (e) => {
                  console.log(e.key);
                  if (e.key === "Enter") {
                    e.preventDefault();
                    //await postItems(qrcode2);
                    //setQrCode2("");
                    if (qrcode && qrcode != "") {
                      getStock(qrcode);
                    } else {
                      setMsgAlert(
                        "กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ."
                      );
                      setOpenAlert(true);
                    }
                  }
                }}
              />

              {/* <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 0,
                  mb: 1,
                  flex: 1,
                  marginLeft: 0,
                  backgroundColor: "green",
                }}
                onClick={() => {
                  //getStock(qrcode);
                  if (qrcode && qrcode != "") {
                    getStock(qrcode);
                  } else {
                    setMsgAlert(
                      "กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ."
                    );
                    setOpenAlert(true);
                  }
                }}
                size="small"
              >
                <SearchIcon />
              </Button> */}
              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 0, mb: 1, flex: 1, marginLeft: 0, padding: 0 }}
                onClick={() => {
                  handleOpen();
                }}
                size="small"
                style={{ minWidth: 90 }}
              >
                <DocumentScannerIcon />
                &nbsp;Scan
              </Button>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: -15,
              }}
            >
              <TextField
                margin="normal"
                required
                fullWidth
                name="item_name"
                label="Item Name"
                //type="text"
                id="item_name"
                inputRef={item_name}
                size="small"
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                //disabled={true}
                value={name}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: -15,
              }}
            >
              <TextField
                margin="normal"
                required
                fullWidth
                name="qty"
                label="Total Qty"
                //type="text"
                id="qty"
                inputRef={qty}
                size="small"
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                //disabled={true}
                value={totalqty}
              />
            </div>
          </Box>
        </CardContent>
        <CardContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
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
                <Typography id="transition-modal-description" sx={{ mt: 2 }}>
                  <Grid component="span">
                    <Scanner
                      fps={10}
                      qrbox={{ width: 250, height: 250 }}
                      disableFlip={false}
                      qrCodeSuccessCallback={onNewScanResult}
                      handleClose={handleClose}
                    />
                  </Grid>
                </Typography>
              </Box>
            </Fade>
          </Modal>
        </CardContent>
        <CardContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={loading}
            onClose={handleCloseLoading}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={loading}>
              <Box sx={style2}>
                <Typography id="transition-modal-description" sx={{ mt: 2 }}>
                  <Grid component="span">
                    <CircularProgress />
                  </Grid>
                </Typography>
                <div>Loading...</div>
              </Box>
            </Fade>
          </Modal>
        </CardContent>
      </Card>
      {showData && (
        <div
          style={{
            minWidth: 275,
            maxWidth: 500,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            justifyItems: "center",
            margin: "auto",
            overflow: "scroll-y",
            height: "100%",
          }}
        >
          <Box sx={{ height: 400 }}>
            <DataGrid
              rows={data}
              columns={columns}
              getRowId={(row) => row.batchNum}
              hideFooter
              //headerHeight={23}
              rowHeight={40}
              slots={{ noRowsOverlay: CustomNoRowsOverlay }}
              //getRowClassName={(params) => `super-app-theme--${params.row.isScaned}`}
              sx={{
                margin: 0,
                padding: 1,
                marginTop: 1,
                fontSize: 11,
                overflow: "scroll-y",
                "& .MuiDataGrid-columnHeaders": {
                  maxHeight: 5,
                  fontWeight: 400,
                  borderRadius: "var(--none, 0px)",
                  borderBottom:
                    "1px solid var(--divider, rgba(210, 210, 210, 0.4))",
                  borderLeft:
                    "var(--none, 0px) solid var(--divider, rgba(210, 210, 210, 0.4))",
                  borderRight:
                    "var(--none, 0px) solid var(--divider, rgba(210, 210, 210, 0.4))",
                  borderTop:
                    "var(--none, 0px) solid var(--divider, rgba(210, 210, 210, 0.4))",
                  background:
                    "var(--primary-selected, rgba(46, 121, 219, 0.6))",
                  alignItems: "space-between !important",
                  height: 5,
                  borderColor: "primary.light",
                },
                "--DataGrid-overlayHeight": "30px",
              }}
            />
          </Box>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginTop: -10,
            }}
          >
            <ColorButton5
              variant="contained"
              startIcon={<DoNotDisturbIcon />}
              onClick={() => {
                //handleCloseAlert();
                setShowData(false);
                setQrCode("");
                setName("");
                setTotalQty("");
              }}
              sx={{
                margin: 2,
                padding: 2,
                height: 30,
                width: 120,
                marginTop: 5,
              }}
            >
              close
            </ColorButton5>
          </div>
        </div>
      )}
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
    </div>
  );
}
