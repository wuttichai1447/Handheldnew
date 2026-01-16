"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import Scanner, {
  handleClickAdvanced,
  handleStop,
} from "../../component/qrreader";
import { Container, Row, Col, Table } from "react-bootstrap";
import { StrictMode, useEffect, useRef, useState } from "react";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import DoneIcon from "@mui/icons-material/Done";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import CircularProgress from "@mui/material/CircularProgress/CircularProgress";
import Typography from "@mui/material/Typography";
import Button, { ButtonProps } from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import NotInterestedIcon from "@mui/icons-material/NotInterested";
import SendIcon from "@mui/icons-material/Send";
import WarningIcon from "@mui/icons-material/Warning";
import SaveIcon from "@mui/icons-material/Save";
//import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
//import StopCircleIcon from '@mui/icons-material/StopCircle';
//import CancelIcon from '@mui/icons-material/Cancel';

import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import React from "react";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";

import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import axios from "axios";

import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import BrokenImageIcon from "@mui/icons-material/BrokenImage";
import ClearIcon from "@mui/icons-material/Clear";

import {
  DataGrid,
  GridColDef,
  GridEventListener,
  GridRowsProp,
} from "@mui/x-data-grid";

//import { useCookies } from "next-client-cookies";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
import { useRouter } from "next/navigation";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Autocomplete from "@mui/material/Autocomplete";
import {
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
} from "@mui/material";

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

const ColorButton2 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(red[500]),
  backgroundColor: red[500],
  "&:hover": {
    backgroundColor: red[700],
  },
  width: "100%",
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
  const [user, setUser] = useState("");
  const [j, setJ]: any = useState({});
  //let session_json: any = "";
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

  const handleClearClick = () => {
    setQrCode("");
  };

  const styles = {
    smallIcon: {
      width: 5,
      height: 5,
    },
  };

  const handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const onTagsChange = (event: any, values: any) => {
    console.log("onTagsChange :: " + JSON.stringify(values));
    if (values) {
      console.log("Location :: " + values.Location);
      setQrCode_location(values.Location);
      setInpQrCode_location(values.Location);
      postStockCountLocation(docNum, values.Location);
      if (qrcode && qrcode != "") {
        postStockCount(docNum, qrcode, values.Location);
      }
    } else {
      console.log("Location null :: " + values);
      setQrCode_location(values);
      setInpQrCode_location(values);
      getDetail(docNum);
    }
  };

  const [openSN, setOpenSN] = useState(false);
  const handleCloseSN = () => {
    setOpenSN(false);
  };
  const [msgSN, setMsgSN] = useState("");
  const [snStyle, setSnStyle] = useState("success");

  const [qrcode, setQrCode] = useState("");
  const [qrcode_location, setQrCode_location] = useState("");
  const [inpqrcode_location, setInpQrCode_location] = useState("");

  const [qrStateTxt, setQrStateTxt] = useState("");
  const [saveState, setSaveState] = useState("");
  const [decodedResults, setDecodedResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const [emps, setEmps] = useState([]);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    handleStop();
    setOpen(false);
  };

  const [open2, setOpen2] = React.useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => {
    handleStop();
    setOpen2(false);
  };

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

  const handleRowClick: GridEventListener<"rowClick"> = (params: any) => {
    //setQrCode(params.row.DocNum);
    getDetail(params.row.DocNum);
    setDocNum(params.row.DocNum);
    //getDocDetail(params.row.DocNum);
  };

  const handleRowClick2: GridEventListener<"rowClick"> = (params: any) => {
    //setQrCode(params.row.DocNum);
    //getDetail(params.row.DocNum);
    //setDocNum(params.row.DocNum);
    //getItems(params.row.DocNum, qrcode);
    //getDocDetail(params.row.DocNum);
    setDocItCode(params.row.ItemCode);
    setDocItBatchNo(params.row.BatchNo);
    setDocItLocation(params.row.Location);
  };

  const handleQrChange = (e: any) => {
    console.log(e.target.value);
    setQrCode(e.target.value);
  };

  const onNewScanResult = (decodedText: any, decodedResult: any) => {
    setDecodedResults(decodedResult);

    if (decodedResult.result.text && decodedResult.result.text != "") {
      setQrCode(decodedResult.result.text);
      if (!qrcode_location || qrcode_location === "") {
        setSnStyle("error");
        setMsgSN("Please scan QR location first.");
        setOpenSN(true);
      } else {
        postStockCount(docNum, decodedResult.result.text, qrcode_location);
      }
    } else {
      setMsgAlert("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
      setOpenAlert(true);
    }
    handleClose();
  };

  const onNewScanResult2 = (decodedText: any, decodedResult: any) => {
    setDecodedResults(decodedResult);
    if (decodedResult.result.text && decodedResult.result.text != "") {
      console.log("Location :: " + decodedResult.result.text);
      setQrCode_location(decodedResult.result.text);
      setInpQrCode_location(decodedResult.result.text);
      console.log("set Location");
      postStockCountLocation(docNum, decodedResult.result.text);
    } else {
      setMsgAlert("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
      setOpenAlert(true);
    }
    handleClose2();
  };

  const handleCloseLoading = () => {
    setLoading(false);
  };

  const apiEndpoint = process.env.BASE_URL + "/StockCount";
  const [showData, setShowData] = useState(false);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [isStep1, setIsStep1] = useState(false);
  const [isStep2, setIsStep2] = useState(false);
  const [isStep3, setIsStep3] = useState(false);

  const [docNum, setDocNum] = useState("");
  const [itemNum, setItemNum] = useState("");
  const [docItBatchNo, setDocItBatchNo] = useState("");
  const [docItCode, setDocItCode] = useState("");
  const [docItLocation, setDocItLocation] = useState("");

  const [openConfirm, setOpenConfirm] = React.useState(false);
  const handleOpenConfirm = () => setOpenConfirm(true);
  const handleCloseConfirm = () => {
    //handleStop();
    setOpenConfirm(false);
  };

  const [openConfirmSave, setOpenConfirmSave] = React.useState(false);
  const handleOpenConfirmSave = () => setOpenConfirmSave(true);
  const handleCloseConfirmSave = () => {
    //handleStop();
    setOpenConfirmSave(false);
  };

  const [openConfirmDel, setOpenConfirmDel] = React.useState(false);
  const handleOpenConfirmDel = () => setOpenConfirmDel(true);
  const handleCloseConfirmDel = () => {
    //handleStop();
    setOpenConfirmDel(false);
  };

  const getDoc = () => {
    setLoading(true);
    setShowData(false);
    try {
      let config = {
        method: "get",
        maxBodyLength: Infinity,
        url: apiEndpoint,
        headers: {
          ContentType: "application/json; charset=utf-8",
          Accept: "application/json",
          "Content-Type": "application/json",
          //endpoint: getCookie("sScanner_conn"),
        },
        data: {},
      };
      axios
        .request(config)
        .then(function (response) {
          if (response.data.data) {
            console.log("data :: " + JSON.stringify(response.data.data));
            setData(response.data.data);
          }

          setLoading(false);
          setIsStep1(true);
          setIsStep3(false);
          setIsStep2(false);
          setShowData(true);
          setQrCode("");
          //item_name = response.data[0].itemName;
        })
        .catch(function (error) {
          console.log(error);
          setLoading(false);
          setShowData(false);
        });
    } catch (error) {
      console.error(error); // NOTE - use "error.response.data` (not "error")
    }
  };

  const [dataLocation, setDataLocation] = useState<any>([]);

  const getDocLocation = (DocNum: string) => {
    setLoading(true);
    //setShowData(false);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Location/" + DocNum,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: getCookie("sScanner_conn"),
      },
      data: {},
    };
    axios
      .request(config)
      .then(function (response) {
        //let data =
        for (let i = 0; i < response.data.data.Details.length; i++) {
          response.data.data.Details[i].id = i + 1;
        }
        console.log("data :: " + JSON.stringify(response.data.data.Details));
        setDataLocation(response.data.data.Details);
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        //setShowData(false);
      });
  };

  const getDetail = (DocNum: string) => {
    setLoading(true);
    setShowData(false);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Doc/" + DocNum,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: {},
    };
    axios
      .request(config)
      .then(function (response) {
        console.log("data :: " + JSON.stringify(response.data.data));
        if (response.data.data.success) {
          setData2(response.data.data.Details);
          getDocLocation(DocNum);
          setLoading(false);
          setIsStep1(false);
          setIsStep3(false);
          setIsStep2(true);
          setShowData(true);
          setQrStateTxt("QrCode");
          setQrCode("");
          setQrCode_location("");
        }

        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const getItems = (DocNum: string, QrCode: string) => {
    setLoading(true);
    setShowData(false);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/QRCode?DocNum=" + DocNum + "&QRCode=" + QrCode,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: {},
    };
    axios
      .request(config)
      .then(function (response) {
        console.log("data :: " + JSON.stringify(response.data));
        if (response.data.length > 0) {
          for (let i = 0; i < response.data.length; i++) {
            response.data[i].id = i + 1;
          }
        }
        setData3(response.data);
        setLoading(false);
        setIsStep1(false);
        setIsStep3(true);
        setIsStep2(false);
        setShowData(true);
        setQrStateTxt("QrCode");
        setQrCode("");
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const delItems = (
    DocNum: string,
    ItemCode: string,
    BatchNo: string,
    Location: string
  ) => {
    setLoading(true);
    //setIsAlert(false);

    let data = JSON.stringify({
      DocNum: docNum,
      UserCode: user,
      ItemCode: ItemCode,
      BatchNo: BatchNo,
      Location: Location,
    });

    //console.log("DocNum :: " + JSON.stringify(DocNum));
    //console.log("ItemCode :: " + JSON.stringify(ItemCode));
    //console.log("BatchNo :: " + JSON.stringify(BatchNo));
    console.log("delete data :: " + JSON.stringify(data));
    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        //endpoint: conn,
      },
      data: JSON.parse(data),
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data.data));
        setLoading(false);
        if (response.data.data.success) {
          setData2(response.data.data.Details);
          setMsgSN("Delete Success.");
          setSnStyle("success");
          setOpenSN(true);
          //getTotal(docNum, ItemCode, BatchNo);
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const postStockCountLocation = (DocNum: string, Location: string) => {
    setLoading(true);
    setShowData(false);
    let data = JSON.stringify({
      DocNum: DocNum,
      Location: Location,
    });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Location",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: JSON.parse(data),
    };

    axios
      .request(config)
      .then((response) => {
        console.log(
          "postStockCountLocation :: ",
          JSON.stringify(response.data)
        );
        if (response.data.data.success) {
          setData2(response.data.data.Details);
          setShowData(true);
          setLoading(false);
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
          setShowData(true);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
        setShowData(true);
      });
  };

  const postStockCount = (DocNum: string, QrCode: string, Location: string) => {
    setLoading(true);
    setShowData(false);
    let data = JSON.stringify({
      DocNum: DocNum,
      Location: Location,
      UserCode: user,
      QRCode: QrCode,
    });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: JSON.parse(data),
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        if (response.data.data.success) {
          setData2(response.data.data.Details);
          setLoading(false);
          setIsStep1(false);
          setIsStep3(false);
          setIsStep2(true);
          setShowData(true);
          setMsgSN(response.data.data.showMsg);
          setSnStyle("success");
          setOpenSN(true);
          setQrCode("");
          //setQrCode_location("");
          //setInpQrCode_location("");
        } else {
          //if errcode = 01 or 02
          if (response.data.data.errCode == "01") {
            setMsgAlert(response.data.data.errorMsg);
            setOpenAlert(true);
            setLoading(false);
            setIsStep1(false);
            setIsStep3(false);
            setIsStep2(true);
            setShowData(true);
          } else if (response.data.data.errCode == "02") {
            setLoading(false);
            setQrCode(QrCode);
            setMsgAlert(response.data.data.errorMsg);
            setOpenConfirm(true);
          } else {
            setMsgAlert(response.data.data.errorMsg);
            setOpenAlert(true);
            setShowData(true);
            setLoading(false);
          }
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
        setShowData(true);
      });
  };

  const postStockCountConfirm = (
    DocNum: string,
    QrCode: string,
    Location: string
  ) => {
    setLoading(true);
    setShowData(false);
    let data = JSON.stringify({
      DocNum: DocNum,
      UserCode: user,
      QRCode: QrCode,
      Location: Location,
    });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/NotIN",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        if (response.data.data.success) {
          setData2(response.data.data.Details);
          setLoading(false);
          setIsStep1(false);
          setIsStep3(false);
          setIsStep2(true);
          setShowData(true);
          setQrCode("");
          //setQrCode_location("");
          //setInpQrCode_location("");
          setMsgSN(response.data.data.showMsg);
          setSnStyle("success");
          setOpenSN(true);
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
        setShowData(true);
      });
  };

  const putItems = () => {
    setLoading(true);
    setShowData(false);
    let data = JSON.stringify({
      DocNum: docNum,
      UserCode: user,
    });

    let config = {
      method: "put",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
      },
      data: JSON.parse(data),
    };
    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        //setIsStep2(false);
        //setIsStep1(true);
        //setIsStep3(false);
        getDoc();
        setQrStateTxt("Document No.");
        setLoading(false);
        setShowData(true);
        setQrCode("");
        setQrCode_location("");
        setInpQrCode_location("");
        setMsgSN("Save Success.");
        setSnStyle("success");
        setOpenSN(true);
      })
      .catch((error) => {
        console.log(error);
        setMsgAlert("ไม่สามารถบันทึกได้");
        setOpenAlert(true);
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
    setQrStateTxt("Document No.");
    getDoc();
  }, []);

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

  const columns: GridColDef[] = [
    {
      field: "DocNum",
      headerName: "DocNum",
      width: 120,
      align: "center",
    },
    {
      field: "DocDate",
      headerName: "DocDate",
      width: 120,
      align: "center",
    },
    {
      field: "Remark",
      headerName: "Remark",
      width: 120,
      align: "center",
    },
  ];

  const columns2: GridColDef[] = [
    {
      field: "LineNo",
      headerName: "LineNo",
      width: 120,
      align: "center",
    },
    {
      field: "ItemCode",
      headerName: "ItemCode",
      width: 120,
      align: "center",
    },
    {
      field: "ItemDesc",
      headerName: "ItemDesc",
      width: 120,
      align: "center",
    },
    {
      field: "Location",
      headerName: "Location",
      width: 120,
      align: "center",
    },
    {
      field: "BatchNo",
      headerName: "BatchNo",
      width: 120,
      align: "center",
    },
    {
      field: "FreezeQty",
      headerName: "FreezeQty",
      width: 120,
      align: "center",
    },
    {
      field: "CountedQty",
      headerName: "CountedQty",
      width: 120,
      align: "center",
    },
    {
      field: "ExpireDate",
      headerName: "ExpireDate",
      width: 120,
      align: "center",
    },
  ];

  const columns3: GridColDef[] = [
    {
      field: "ItemCode",
      headerName: "ItemCode",
      width: 120,
      align: "center",
    },
    {
      field: "ItemName",
      headerName: "ItemName",
      width: 120,
      align: "center",
    },
    {
      field: "OnHand",
      headerName: "OnHand",
      width: 120,
      align: "center",
    },
    {
      field: "Unit",
      headerName: "Unit",
      width: 120,
      align: "center",
    },
    {
      field: "LotNo",
      headerName: "LotNo",
      width: 120,
      align: "center",
    },
    {
      field: "ExpDate",
      headerName: "ExpDate",
      width: 120,
      align: "center",
    },
    {
      field: "InDate",
      headerName: "InDate",
      width: 120,
      align: "center",
    },
    {
      field: "Location",
      headerName: "Location",
      width: 120,
      align: "center",
    },
  ];
  if (j.login) {
    if (!user) {
      console.log("j :: ", j);
      setUser(j.username);
      console.log("login :: ", j.login);
    }
  }
  return (
    <div className="border-menu">
      <Card
        sx={{
          minWidth: 275,
          maxWidth: 500,
          margin: "auto",
          marginTop: 0,
          height: 50,
        }}
        variant="outlined"
      >
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: -1,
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
                id="docNo"
                label="DocumentNo"
                name="docNo"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ marginTop: 0, maxWidth: 200, marginLeft: 0 }}
                inputProps={{
                  style: {
                    height: "14px",
                    fontSize: "13px",
                  },
                }}
                value={docNum}
                disabled={!isStep1}
              />
              {isStep1 && (
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 0,
                    mb: 1,
                    flex: 1,

                    backgroundColor: "green",
                  }}
                  onClick={() => {
                    if (docNum && docNum != "") {
                      if (isStep1) {
                        getDetail(docNum);
                        setDocNum(docNum);
                      }
                    } else {
                      setMsgAlert("กรุณาใส่ Code เพื่อทำรายการ.");
                      setOpenAlert(true);
                    }
                  }}
                  size="small"
                >
                  <SearchIcon />
                </Button>
              )}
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
                <Typography
                  id="transition-modal-description"
                  sx={{ mt: 2 }}
                  component="span"
                >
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
            open={open2}
            onClose={handleClose2}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={open2}>
              <Box sx={style}>
                <Typography
                  id="transition-modal-description"
                  sx={{ mt: 2 }}
                  component="span"
                >
                  <Grid component="span">
                    <Scanner
                      fps={10}
                      qrbox={{ width: 250, height: 250 }}
                      disableFlip={false}
                      qrCodeSuccessCallback={onNewScanResult2}
                      handleClose={handleClose2}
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
      {!isStep1 && (
        <Card
          sx={{
            minWidth: 275,
            maxWidth: 500,
            margin: "auto",
            marginTop: 1,
            height: 90,
            padding: 1,
          }}
          variant="outlined"
        >
          <Box component="form" noValidate sx={{ mt: 0 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Autocomplete
                freeSolo
                value={qrcode_location || ""}
                inputValue={inpqrcode_location || ""}
                autoSelect={true}
                disablePortal
                id="combo-location"
                options={dataLocation || []}
                sx={{
                  width: 300,
                  mb: 1,
                  "& .MuiInputBase-root": {
                    height: 33,
                  },
                }}
                size="small"
                isOptionEqualToValue={(option, value) =>
                  option.value === value.value
                }
                getOptionLabel={(option: any) => option.Location || ""}
                renderOption={(props: any, option: any) => {
                  return (
                    <Box component="li" {...props} key={option.Location}>
                      {option.Location}
                    </Box>
                  );
                }}
                renderInput={(params: any) => (
                  <TextField {...params} label="Location" />
                )}
                onChange={onTagsChange}
              />
              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 0, mb: 1, flex: 1, marginLeft: 0, padding: 0 }}
                onClick={() => {
                  handleOpen2();
                }}
                size="small"
                style={{ minWidth: 90 }}
              >
                <DocumentScannerIcon />
                &nbsp;Scan
              </Button>
            </div>
          </Box>
          <Box component="form" noValidate sx={{ mt: 0 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              {/* <TextField
                margin="normal"
                required
                fullWidth
                id="qrcode"
                label="QrCode"
                name="qrcode"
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
                    if (
                      qrcode_location &&
                      qrcode_location != "" &&
                      qrcode &&
                      qrcode != ""
                    ) {
                      postStockCount(docNum, qrcode,qrcode_location);
                    } else {
                      if (!qrcode_location || qrcode_location === "") {
                        setSnStyle("error");
                        setMsgSN("Please scan QR location first.");
                        setOpenSN(true);
                      } else if (!qrcode || qrcode === "") {
                        setSnStyle("error");
                        setMsgSN("Please scan QRCode first.");
                        setOpenSN(true);
                      }
                    }
                  }
                }}
              /> */}
              <FormControl
                sx={{ m: 0, height: 30 }}
                variant="outlined"
                fullWidth
                size="small"
              >
                <InputLabel htmlFor="outlined-adornment">QrCode</InputLabel>
                <OutlinedInput
                  id="outlined-adornment"
                  sx={{ height: 32 }}
                  type={"text"}
                  value={qrcode}
                  onChange={handleQrChange}
                  onKeyDown={async (e) => {
                    console.log(e.key);
                    if (e.key === "Enter") {
                      e.preventDefault();
                      if (
                        qrcode_location &&
                        qrcode_location != "" &&
                        qrcode &&
                        qrcode != ""
                      ) {
                        postStockCount(docNum, qrcode, qrcode_location);
                      } else {
                        if (!qrcode_location || qrcode_location === "") {
                          setSnStyle("error");
                          setMsgSN("Please scan QR location first.");
                          setOpenSN(true);
                        } else if (!qrcode || qrcode === "") {
                          setSnStyle("error");
                          setMsgSN("Please scan QRCode first.");
                          setOpenSN(true);
                        }
                      }
                    }
                  }}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClearClick}
                        onMouseDown={handleMouseDown}
                        edge="end"
                      >
                        <ClearIcon style={{ fontSize: 20 }} />
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />
              </FormControl>
              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 0, mb: 1, flex: 1, marginLeft: 0, padding: 0 }}
                onClick={() => {
                  handleOpen();
                }}
                size="small"
                style={{ minWidth: 90, height: 32 }}
              >
                <DocumentScannerIcon />
                &nbsp;Scan
              </Button>
            </div>
          </Box>
        </Card>
      )}

      {showData && (
        <div
          style={{
            minWidth: 275,
            maxWidth: 400,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            justifyItems: "center",
            margin: "auto",
            overflow: "scroll-y",
            height: "100%",
          }}
        >
          {isStep1 && (
            <Box sx={{ height: 500 }}>
              <DataGrid
                rows={data}
                columns={columns}
                getRowId={(row) => row.DocNum}
                hideFooter
                onRowClick={handleRowClick}
                rowHeight={40}
                slots={{ noRowsOverlay: CustomNoRowsOverlay }}
                //checkboxSelection
                //disableRowSelectionOnClick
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
          )}
          {isStep2 && (
            <Box sx={{ height: 400 }}>
              <DataGrid
                rows={data2}
                columns={columns2}
                getRowId={(row) => row.LineNo}
                hideFooter
                onRowClick={handleRowClick2}
                rowHeight={40}
                slots={{ noRowsOverlay: CustomNoRowsOverlay }}
                //checkboxSelection
                //disableRowSelectionOnClick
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
          )}
        </div>
      )}
      {showData && isStep2 && (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            justifyItems: "center",
            marginTop: 25,
          }}
        >
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 0,
              mb: 1,
              flex: 1,
              marginLeft: 0,
              backgroundColor: "grey",
              width: 80,
            }}
            onClick={() => {
              if (isStep2) {
                setIsStep2(false);
                setIsStep1(true);
                setIsStep3(false);
                setQrStateTxt("Document No.");
                setQrCode("");
              }
            }}
            size="small"
            //style={{ margin: "auto", minWidth: 90, maxWidth: 120, height: 35 }}
          >
            <BackspaceIcon />
            &nbsp;Back
          </Button>
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 0,
              mb: 1,
              flex: 1,
              marginLeft: 2,
              backgroundColor: "red",
              width: 80,
            }}
            onClick={() => {
              if (docItCode != "" && docItBatchNo != "") {
                setOpenConfirmDel(true);
              } else {
                setMsgAlert("กรุณาเลือก item ในตารางก่อน");
                setOpenAlert(true);
              }
            }}
            size="small"
          >
            <DeleteForeverIcon />
            &nbsp;ลบ
          </Button>
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 0,
              mb: 1,
              flex: 1,
              marginLeft: 2,
              backgroundColor: "green",
              width: 80,
            }}
            onClick={() => {
              handleOpenConfirmSave();
            }}
            size="small"
          >
            <SaveIcon />
            &nbsp;Save
          </Button>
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
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openConfirmSave}
        onClose={handleCloseConfirmSave}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openConfirmSave}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Item Save Confirm
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Do you want to save Doc N0. {docNum}?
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
                  //push("/auth/signout");
                  //delItems(docNum, docItCode, docItBatchNo);
                  putItems();
                  handleCloseConfirmSave();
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
                  handleCloseConfirmSave();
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
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openConfirmDel}
        onClose={handleCloseConfirmDel}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openConfirmDel}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Item Delete Confirm
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Do you want to delete itemcode {docItCode} batchNo {docItBatchNo}?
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
                  //push("/auth/signout");
                  delItems(docNum, docItCode, docItBatchNo, docItLocation);
                  handleCloseConfirmDel();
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
                  handleCloseConfirmDel();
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
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Item Save Confirm
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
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
              <ColorButton2
                variant="contained"
                startIcon={<DoneIcon />}
                onClick={() => {
                  //push("/auth/signout");
                  //delItems(docNum, docItCode, docItBatchNo);
                  postStockCountConfirm(docNum, qrcode, qrcode_location);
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
                Yes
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
                No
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
          sx={{
            width: "100%",
            whiteSpace: "pre-wrap",
            backgroundColor: snStyle === "success" ? "#80ff80" : null,
            color: snStyle === "success" ? "black" : null,
          }}
        >
          {msgSN}
        </Alert>
      </Snackbar>
      {/* <Snackbar open={openSN2} autoHideDuration={6000} onClose={handleCloseSN2}>
        <Alert
          onClose={handleCloseSN2}
          severity={snStyle === "success" ? "success" : "error"}
          variant="filled"
          sx={{ width: "100%", whiteSpace: "pre-wrap" ,backgroundColor:"#80ff80",color:"black" }}
        >
          {msgSN}
        </Alert>
      </Snackbar> */}
    </div>
  );
}
