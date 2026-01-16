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
import SendIcon from "@mui/icons-material/Send";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import React from "react";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";

import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import axios from "axios";

import Alert from "@mui/material/Alert";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import SaveIcon from "@mui/icons-material/Save";

import WarningIcon from "@mui/icons-material/Warning";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import BrokenImageIcon from "@mui/icons-material/BrokenImage";

//import { useCookies } from "next-client-cookies";
import https from "https";

import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
import { useRouter } from "next/navigation";

import {
  DataGrid,
  GridColDef,
  GridEventListener,
  GridRowsProp,
} from "@mui/x-data-grid";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

import Snackbar from "@mui/material/Snackbar";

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

const ColorButton2 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(red[500]),
  backgroundColor: red[500],
  "&:hover": {
    backgroundColor: red[700],
  },
  width: "100%",
}));

export default function Page() {
  const [qrcode, setQrCode] = useState("");
  const [qrcode2, setQrCode2] = useState("");
  const [location, setLocation] = useState("");
  const [dataSelectLocation, setdataSelectLocation] = useState({});
  const [decodedResults, setDecodedResults] = useState([]);
  const [decodedResults2, setDecodedResults2] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openSN, setOpenSN] = useState(false);
  const handleCloseSN = () => {
    setOpenSN(false);
  };
  const [msgSN, setMsgSN] = useState("");
  const [snStyle, setSnStyle] = useState("success");

  const [isStep1, setIsStep1] = useState(false);
  const [isStep2, setIsStep2] = useState(false);
  const [isStep3, setIsStep3] = useState(false);

  const [data, setData]: any = useState([]);
  const [dataDoc, setDataDoc] = useState([]);

  const [docNum, setDocNum] = useState("");
  const [docDate, setDocDate] = useState("");
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("");
  const { push } = useRouter();
  //const [docDate, setDocDate] = useState("");

  const [docItBatchNo, setDocItBatchNo] = useState("");
  const [docItName, setDocItName] = useState("");
  const [docScanQty, setDocScanQty] = useState(0);
  const [docDeliveryQty, setdocDeliveryQty] = useState(0);
  const [docDiffQty, setDocDiffQty] = useState(0);
  const [docFailQty, setDocFailQty] = useState(0);
  const [docItLocation, setDocItLocation] = useState("");
  const [docItExp, setDocItExp] = useState("");
  const [docItStore, setDocItStore] = useState("");
  const [docItRemark, setDocItRemark] = useState([]);
  const [docItCode, setDocItCode] = useState("");

  const [conn, setConn] = React.useState("");

  const [openAlert, setOpenAlert] = useState(false);
  const [msgAlert, setMsgAlert] = useState("");
  const handleCloseAlert = () => {
    //handleStop();
    setOpenAlert(false);
  };


  const [showConfirmPut, setShowConfirmPut] = useState(false);
  const handleCloseConfirmPut = () => {
    //handleStop();
    setShowConfirmPut(false);
  };

  const [openConfirm, setOpenConfirm] = React.useState(false);
  const handleOpenConfirm = () => setOpenConfirm(true);
  const handleCloseConfirm = () => {
    //handleStop();
    setOpenConfirm(false);
  };

  const handleOpenAlert = () => {
    //handleStop();
    setOpenAlert(true);
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    handleStop();
    setOpen(false);
  };

  const [openMultiLocation, setOpenMultiLocation] = React.useState(false);
  const handleOpenMultiLocation = () => setOpenMultiLocation(true);
  const handleCloseMultiLocation = () => {
    setOpenMultiLocation(false);
  };

  const [isAlert, setIsAlert] = useState(false);
  const handleClose3 = () => {
    //handleStop();
    setIsAlert(false);
  };

  const [open2, setOpen2] = React.useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => {
    handleStop();
    setOpen2(false);
  };

  const handleQrChange = (e: any) => {
    console.log(e.target.value);
    setQrCode(e.target.value);
  };

  const handleQrChange2 = (e: any) => {
    console.log(e.target.value);
    setQrCode2(e.target.value);
  };

  const getDocDate = (DocNum: string, DocType: string) => {
    let docdate: string = "";
    for (let i = 0; i < data.length; i++) {
      if (data[i].DocNum == DocNum && data[i].DocType) {
        console.log("DocDate :: " + data[i].DocDate);
        setDocDate(data[i].DocDate);
        return data[i].DocDate;
      }
    }
    return docdate;
  };

  const onNewScanResult = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults(decodedResult);
    setQrCode(decodedResult.result.text);
    handleClose();
    getDocDetail(
      decodedResult.result.text
    );
    /* if (docType != "") {
      getDocDetail(
        decodedResult.result.text
      );
    } else {
    } */

    //getStock(decodedResult.result.text);
  };

  const onNewScanResult2 = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults2(decodedResult);
    //setQrCode2(decodedResult.result.text);
    handleClose2();
    postItems(docNum, decodedResult.result.text);
    //getStock(decodedResult.result.text);
  };

  const handleCloseLoading = () => {
    setLoading(false);
  };

  const apiEndpoint = process.env.BASE_URL + "/Order";
  const [showData, setShowData] = useState(false);

  const [dataType, setDataType]: any = useState([{}]);
  const [dataLocation, setDataLocation]: any = useState([{}]);

  const getDoc = () => {
    setLoading(true);
    setShowData(false);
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
        console.log("data :: " + JSON.stringify(response.data.data));
        let dd: any = [];
        if (response.data.data && response.data.data.length > 0) {
          for (let i = 0; i < response.data.data.length; i++) {
            response.data.data[i].id = i + 1;
            console.log(
              "i :: " + i + " ::" + dd.indexOf(response.data.data[i].DocType)
            );
            /* let have_type = false;
            for (let j = 0; j < dd.length; j++) {
              if (dd[j].DocType == response.data.data[i].DocType) {
                have_type = true;
                break;
              }
            }
            if (!have_type) {
              dd.push({
                id: response.data.data[i].id,
                DocType: response.data.data[i].DocType,
              });
            } */
          }
        }

        console.log("dd :: " + JSON.stringify(dd));
        setDataType(dd);

        setData(response.data.data);
        setLoading(false);
        setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false);

        setShowData(true);
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  //let getUserfromLocalStorage :any;

  const getDocDetail = (DocNum: string) => {
    setLoading(true);
    setShowData(false);
    setIsAlert(false);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Detail",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: { "DocNum": DocNum, "UserCode": user },
    };
    axios
      .request(config)
      .then(function (response) {
        console.log("data :: " + JSON.stringify(response.data.data[0]));
        console.log(
          "details :: " + JSON.stringify(response.data.data[0].Details)
        );
        if (response.data.data[0].Details) {
          setDataDoc(response.data.data[0].Details);
        } else {
          setDataDoc([]);
        }

        setIsStep2(true);
        setIsStep1(false);
        setIsStep3(false);
        setDocNum(DocNum);
        //setDocDate(DocDate);
        setLoading(false);
        //setDocType(DocType);
        setShowData(true);
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const putOrder = () => {
    setLoading(true);
    let data = {
      UserCode: user,
      DocNum: docNum,
    };
    let config = {
      method: "put",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      timeout: 20000,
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
      .then(function (response) {
        console.log("response data :: " + JSON.stringify(response.data));
        if (response.data.data.success) {
          setSnStyle("success");
          setMsgSN(
            "Stock Delivery is successfully. SapDocNo='" +
            response.data.data.sapdocno +
            "'"
          );
          setOpenSN(true);
          setLoading(false);
          setShowData(false);

          setQrCode("");
          setIsStep1(true);
          setIsStep2(false);
          //setData([]);
          getDoc();       
          setShowConfirmPut(false);
        } else {
          setMsgAlert(
            "Stock Delivery is Unsuccessfully. (" +
            response.data.data.error +
            ")"
          );
          setOpenAlert(true);
        }
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
      })
      .finally();
    {
      setLoading(false);
    }
  };

  const postItems = (DocNum: string, QrCode: string) => {
    setLoading(true);
    setShowData(false);
    setIsAlert(false);
    let data = JSON.stringify({
      DocNum: DocNum,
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
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        console.log("data :: ", JSON.stringify(response.data.data));
        if (response.data.data.success) {
          if (response.data.data.errorMsg === "multilocation") {
            //console.log("data multilocation :: ", JSON.stringify(response.data.data));
            let dt = response.data.data.Details;
            for (let i = 0; i < dt.length; i++) {
              dt[i].id = i + 1;
            }
            setDataLocation(dt);
            setShowData(true);
            setIsStep2(true);
            setIsStep1(false);
            setIsStep3(false);
            setOpenMultiLocation(true);
            setSnStyle("success");
            setMsgSN(response.data.data.errorMsg);
            setOpenSN(true);
          } else {
            setDataDoc(response.data.data.Details);
            const arr_qr = QrCode.split("_");
            if (arr_qr.length > 2) {
              //getTotal('231010001', arr_qr[0], arr_qr[1]);
              getTotal(DocNum, arr_qr[0]);
              setShowData(true);
              setIsStep2(true);
              setIsStep1(false);
              setIsStep3(false);
              setSnStyle("success");
              setMsgSN(response.data.data.errorMsg);
              setOpenSN(true);
            } else {
              setMsgAlert("ไม่มี Document number หรือ Batch Number");
              setOpenAlert(true);
              setShowData(true);
              setSnStyle("error");
              setMsgSN("Scan Incompleted.");
              setOpenSN(true);
            }
          }
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
          setShowData(true);
          setSnStyle("error");
          setMsgSN("Scan Incompleted.");
          setOpenSN(true);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const postItems_location = (data: any) => {
    setLoading(true);
    setShowData(false);
    setIsAlert(false);
    console.log('data :: ', JSON.stringify(data));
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
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        console.log("data :: ", JSON.stringify(response.data.data));
        if (response.data.data.success) {
          setDataDoc(response.data.data.Details);
          getTotal(data.DocNum, data.ItemCode);
          setShowData(true);
          setIsStep2(true);
          setIsStep1(false);
          setIsStep3(false);
          setSnStyle("success");
          setMsgSN(response.data.data.errorMsg);
          setOpenSN(true);
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
          setShowData(true);
          setSnStyle("error");
          setMsgSN("Scan Incompleted.");
          setOpenSN(true);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const getTotal = (
    DocNum: string,
    ItemCode: string,
  ) => {
    setLoading(true);
    let data = {
      "DocNum": DocNum,
      "ItemCode": ItemCode
    };
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url:
        apiEndpoint +
        "/Line",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        //endpoint: conn,
      },
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data.data));
        setDocScanQty(response.data.data[0].ScanedQty);
        setdocDeliveryQty(response.data.data[0].OrderQty);
        setDocDiffQty(response.data.data[0].DiffQty);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  function delItems(docItCode: string, docItBatchNo: string) {
    setLoading(true);
    let data = JSON.stringify({
      DocNum: docNum,
      //DocType: docType,
      ItemCode: docItCode,
      BatchNo: docItBatchNo,
      UserCode: user,
    });
    console.log("data :: " + data);
    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        ContentType: "application/json",
        //endpoint: conn,
      },
      data: JSON.parse(data),
    };
    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data.data));
        if (
          response.data.data.Details &&
          response.data.data.Details.length > 0
        ) {
          setDataDoc(response.data.data.Details);
          getTotal(docNum, docItCode);
          setSnStyle("success");
          setMsgSN("Delete Completed.");
          setOpenSN(true);
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
          setSnStyle("error");
          setMsgSN("Delete Incompleted.");
          setOpenSN(true);
        }

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }

  const handleChange = (event: SelectChangeEvent) => {
    setLocation(event.target.value);
    console.log('value ::', event.target.value);
    for (let i = 0; i < dataLocation.length; i++) {
      if (dataLocation[i].Location === event.target.value) {
        console.log('dataLocation[' + i + '].Location ::', dataLocation[i].Location);
        setdataSelectLocation(dataLocation[i]);
        return;
      }
    }
    //setdataSelectLocation(dataLocation[Number(event.target.value)-1])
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
    //setMessage(`Movie "${params.row.title}" clicked`);
    setQrCode(params.row.DocNum);
    //console.log("doctype :: " + params.row.DocType);
    //setDocType(params.row.DocType);
    getDocDetail(params.row.DocNum);
  };

  const handleRowClick2: GridEventListener<"rowClick"> = (params: any) => {
    setDocItName(params.row.ItemName);
    setDocItBatchNo(params.row.BatchNo);
    setDocItCode(params.row.ItemCode);
    getTotal(docNum, params.row.ItemCode);
  };

  const [userName, setUserName]: any = useState(null);
  //const cookies = useCookies();
  const [user, setUser] = useState("");
  const [j, setJ]: any = useState({});
  //let session_json: any = "";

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
    setIsStep1(true);
    setIsStep2(false);
    getDoc();
  }, []);

  const columns: GridColDef[] = [
    /* {
      field: "DocType",
      headerName: "DocType",
      width: 120,
      align: "center",
    }, */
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
      field: "Reference",
      headerName: "Reference",
      width: 120,
      align: "center",
    },
    {
      field: "CustomerName",
      headerName: "CustomerName",
      width: 220,
      align: "center",
    },
  ];

  const columns2: GridColDef[] = [
    {
      field: "LineNo",
      headerName: "No",
      width: 100,
      align: "center",
    },
    {
      field: "BatchNo",
      headerName: "BatchNo",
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
      field: "ItemName",
      headerName: "ItemName",
      width: 230,
      align: "center",
    },
    {
      field: "SCTPartNo",
      headerName: "SCTPartNo",
      width: 200,
      align: "center",
    },
    {
      field: "OrderQty",
      headerName: "OrderQty",
      width: 130,
      align: "center",
    },
    {
      field: "Unit",
      headerName: "Unit",
      width: 100,
      align: "center",
    },
    {
      field: "TotalScanedQty",
      headerName: "TotalScanedQty",
      width: 130,
      align: "center",
    },
    {
      field: "ExpDate",
      headerName: "ExpDate",
      width: 130,
      align: "center",
    },
    {
      field: "BatchQty",
      headerName: "BatchQty",
      width: 130,
      align: "center",
    },
  ];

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
          height: isStep1 ? 60 : 60,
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
          {isStep1 && (
            <Box component="form" noValidate sx={{ mt: 0 }}>
              {/*<div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: -10,
                }}
              >
                <FormControl sx={{ flex: 1 }}>
                  <InputLabel
                    id="demo-simple-select-label"
                    style={{ marginTop: 0 }}
                  >
                    Document Type
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={docType}
                    label="Document Type"
                    onChange={handleChange}
                    sx={{ height: 45 }}
                  >
                    {dataType.map((d: any) => (
                      <MenuItem key={d.id} value={d.DocType}>
                        {d.DocType}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>*/}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: 7,
                }}
              >
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="qrcode"
                  label="Document No."
                  name="qrcode"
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
                />
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 0,
                    mb: 1,
                    flex: 1,
                    //marginBottom:2,
                    backgroundColor: "green",
                  }}
                  onClick={() => {
                    if (isStep1) {
                      //getDetail(qrcode);
                      setDocNum(qrcode);
                      //setDocDate(getDocDate(qrcode, docType));
                      getDocDetail(
                        qrcode
                      );
                    }
                    /* if (isStep2) {
                      //get
                    } */
                  }}
                  size="small"
                >
                  <SearchIcon />
                </Button>
                {/* <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 0, mb: 1, flex: 1, marginLeft: 3, padding: 0 }}
                  onClick={() => {
                    handleOpen();
                  }}
                  size="small"
                  style={{ minWidth: 90 }}
                >
                  <DocumentScannerIcon />
                  &nbsp;Scan
                </Button> */}
                {/* <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 0, mb: 1, flex: 1 }}
                  onClick={() => {
                    handleOpen();
                  }}
                  size="small"
                >
                  Scan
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
                  }}
                  onClick={() => {
                    //getStock(qrcode);
                    //getDocDetail(qrcode);
                    //getDocDetail(qrcode,params.row.DocType,params.row.DocDate);
                  }}
                  size="small"
                >
                  Open
                </Button> */}
              </div>
            </Box>
          )}
          {isStep2 && (
            <Box component="form" noValidate sx={{ mt: -1 }}>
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
                  id="qrcode_"
                  label="QrCode"
                  name="qrcode_"
                  //inputRef={item_code}
                  autoFocus
                  size="small"
                  sx={{ flex: 5, marginTop: 0 }}
                  inputProps={{
                    style: {
                      height: "15px",
                    },
                  }}
                  value={qrcode2}
                  onChange={handleQrChange2}
                  onKeyDown={async (e) => {
                    console.log(e.key);
                    if (e.key === "Enter") {
                      e.preventDefault();
                      await postItems(docNum, qrcode2);
                      setQrCode2("");
                      //(qrcode2);
                      //this.setState({ message: e.target.value },
                      /*  () => { 
                        alert(this.state.message); 
                    }); */
                    }
                  }}

                //disabled={!isStep3}
                />
                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 0, mb: 1, flex: 1 }}
                  onClick={() => {
                    handleOpen2();
                  }}
                  size="small"
                  style={{ minWidth: 90 }}
                //disabled={!isStep3}
                >
                  <DocumentScannerIcon />
                  &nbsp;Scan
                </Button>
                {/* &nbsp; &nbsp;
                {isStep3 && (
                  <FormGroup>
                    <FormControlLabel
                      control={<Checkbox />}
                      label="เช็คสินค้า"
                      //disabled={!isStep3}
                    />
                  </FormGroup>
                )}
                {isStep3 && (
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      mt: 0,
                      mb: 1,
                      flex: 1,
                      marginLeft: 2,
                      backgroundColor: "green",
                    }}
                    onClick={() => {
                      //getStock(qrcode);
                    }}
                    size="small"
                  >
                    Add
                  </Button>
                )} */}
              </div>
            </Box>
          )}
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
                <Typography id="transition-modal-description" sx={{ mt: 2 }}>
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
            open={isAlert}
            onClose={handleClose3}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={isAlert}>
              <Box sx={style}>
                <Typography id="transition-modal-description" sx={{ mt: 2 }}>
                  <Grid component="span">
                    <Alert severity="warning">ไม่พบรายการ.</Alert>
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
          {isStep1 && (
            <Box sx={{ height: 500 }}>
              <DataGrid
                rows={data}
                columns={columns}
                getRowId={(row) => row.id}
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
            <Box sx={{ height: 380 }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyItems: "center",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 0,

                }}
              >
                {/* <div style={{ display: "flex", flexDirection: "row" }}> */}
                <TextField
                  margin="normal"
                  required
                  //fullWidth
                  id="doc_num_d"
                  label="Doc Number"
                  name="doc_num_d"
                  //inputRef={item_code}
                  autoFocus
                  size="small"
                  sx={{ flex: 1, marginTop: 1, width: 320 }}
                  inputProps={{
                    style: {
                      height: "15px",
                    },
                  }}
                  value={docNum}
                />
                {/* <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="doc_num_d"
                    label="Doc Date"
                    name="doc_num_d"
                    //inputRef={item_code}
                    autoFocus
                    size="small"
                    sx={{ flex: 5, marginTop: 0 }}
                    inputProps={{
                      style: {
                        height: "15px",
                      },
                    }}
                    value={docDate}
                  /> */}
                {/* </div> */}
              </div>

              <DataGrid
                rows={dataDoc}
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
                  marginTop: 0,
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
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                justifyItems: "center",
                margin: "auto",
                marginTop: 90,
              }}
            >
              <TextField
                margin="normal"
                required
                fullWidth
                id="ScanedQty"
                label="ScanedQty"
                name="ScanedQty"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ flex: 5, marginTop: 0, width: 140 }}
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                value={docScanQty}
                disabled={true}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                id="OrderQty"
                label="OrderQty"
                name="OrderQty"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ flex: 5, marginTop: 0 }}
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                value={docDeliveryQty}
                disabled={true}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                id="diffQty"
                label="DiffQty"
                name="diffQty"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ flex: 5, marginTop: 0, width: 140 }}
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                value={docDiffQty}
                disabled={true}
              />
            </div>
          )}
          {isStep2 && (
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                justifyItems: "center",
                margin: "auto",
                marginTop: 10,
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
                  width: 100,
                }}
                onClick={() => {
                  //getStock(qrcode);
                  setIsStep1(true);
                  setIsStep2(false);
                  setQrCode("");
                }}
                size="small"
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

                  width: 100,
                }}
                onClick={() => {
                  setShowConfirmPut(true);
                }}
                size="small"
                color="success"
              >
                <SaveIcon />
                &nbsp;Save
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
                  width: 100,
                }}
                onClick={() => {
                  if (docItCode != "" && docItBatchNo != "") {
                    setOpenConfirm(true);
                  } else {
                    setMsgAlert("กรุณาเลือก item ในตารางก่อน");
                    setOpenAlert(true);
                  }
                }}
                size="small"
              >
                <DeleteForeverIcon />
                &nbsp;Delete
              </Button>
              {/* <Button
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
                  //getStock(qrcode);
                  //setIsStep1(true);
                  //setIsStep2(false);
                }}
                size="small"
              >
                <SaveIcon />
                &nbsp;Save
              </Button> */}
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
                  component="h1"
                >
                  Item Delete Confirm
                </Typography>
                <Typography id="transition-modal-description" sx={{ mt: 2 }}>
                  Do you want to delete itemcode {docItCode} batchNo{" "}
                  {docItBatchNo}?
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
                      delItems(docItCode, docItBatchNo);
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
          <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openMultiLocation}
            onClose={handleCloseMultiLocation}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={openMultiLocation}>
              <Box sx={style}>
                <Typography
                  id="transition-modal-title"
                  variant="h6"
                  component="h1"
                >
                  Please select location
                </Typography>
                <Typography id="transition-modal-description" sx={{
                  mt: 2, display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                }}>
                  {/* <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      marginTop: -10,
                    }}
                  > */}
                  <FormControl sx={{ flex: 1 }}>
                    <InputLabel
                      id="demo-simple-select-label"
                      style={{ marginTop: 0 }}
                    >
                      Location
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={location}
                      label="Document Type"
                      onChange={handleChange}
                      sx={{ height: 45 }}
                    >
                      {dataLocation.map((d: any) => (
                        <MenuItem key={d.id} value={d.Location}>
                          {d.Location}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {/* </div> */}
                </Typography>
                <Typography id="transition-modal-description" sx={{
                  mt: 2, display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                }}>
                  {/* <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: 2,
                  }}
                > */}
                  <ColorButton2
                    variant="contained"
                    startIcon={<DoneIcon />}
                    onClick={() => {
                      //push("/auth/signout");
                      //delItems(docItCode, docItBatchNo);
                      postItems_location(dataSelectLocation);
                      handleCloseMultiLocation();
                      setLocation("");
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
                      handleCloseMultiLocation();
                      setLocation("");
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
                </Typography>
              </Box>
            </Fade>
          </Modal>
          <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={showConfirmPut}
            onClose={handleCloseConfirmPut}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={showConfirmPut}>
              <Box sx={style}>
                <Typography variant="h6" gutterBottom>
                  <SendIcon />
                  &nbsp;Do you want to save data?
                </Typography>

                <div
                  style={{
                    border: "1px solid grey",
                    borderRadius: 5,
                    marginTop: 14,
                    padding: 10,
                    display: "flex",
                    flexDirection: "row",
                  }}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 0, mb: 0, flex: 1 }}
                    onClick={() => {
                      putOrder();
                    }}
                    size="small"
                    color="success"
                  //disabled={!postSuccess}
                  >
                    <SaveIcon />
                    &nbsp;Save
                  </Button>&nbsp;&nbsp;
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 0, mb: 0, flex: 1 }}
                    onClick={() => {
                      //putOrder();
                      handleCloseConfirmPut();
                    }}
                    size="small"
                    color="error"
                  //disabled={!postSuccess}
                  >
                    <DeleteOutlineIcon />
                    &nbsp;Cancel
                  </Button>
                </div>
              </Box>
            </Fade>
          </Modal>
        </div>
      )}
      <Snackbar open={openSN} autoHideDuration={6000} onClose={handleCloseSN}>
        <Alert
          onClose={handleCloseSN}
          severity={snStyle === "success" ? "success" : "error"}
          variant="filled"
          sx={{ width: "100%", whiteSpace: "pre-wrap", backgroundColor: snStyle === "success" ? "#80ff80" : null, color: snStyle === "success" ? "black" : null }}
        >
          {msgSN}
        </Alert>
      </Snackbar>
    </div>
  );
}
