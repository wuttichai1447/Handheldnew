"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import Scanner, {
  handleClickAdvanced2,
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

import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import React from "react";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";

import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import axios from "axios";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import SaveIcon from "@mui/icons-material/Save";
import WarningIcon from "@mui/icons-material/Warning";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

import BrokenImageOutlinedIcon from "@mui/icons-material/BrokenImageOutlined";
import BrokenImageIcon from "@mui/icons-material/BrokenImage";

import InfoIcon from "@mui/icons-material/Info";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

//import Textarea from '@mui/joy/Textarea';
//import DoneIcon from '@mui/icons-material/Done';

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
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { useRouter } from "next/navigation";

//import { useCookies } from "next-client-cookies";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";

import Autocomplete from "@mui/material/Autocomplete";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { Chip } from "@mui/material";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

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

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

export default function Page() {
  const [user, setUser] = useState("");
  const [j, setJ]: any = useState({});
  //let session_json: any = "";
  const { push } = useRouter();

  const [openSN, setOpenSN] = useState(false);
  const handleCloseSN = () => {
    setOpenSN(false);
  };
  const [msgSN, setMsgSN] = useState("");
  const [snStyle, setSnStyle] = useState("success");

  const [qrcode, setQrCode] = useState("");
  const [qrcode2, setQrCode2] = useState("");
  const [decodedResults, setDecodedResults] = useState([]);
  const [decodedResults2, setDecodedResults2] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isStep1, setIsStep1] = useState(false);
  const [isStep2, setIsStep2] = useState(false);
  const [isStep3, setIsStep3] = useState(false);

  const [data, setData] = useState([]);
  const [dataRemark, setDataRemark] = useState([]);
  const [dataDoc, setDataDoc]: any = useState([]);

  const [docNum, setDocNum] = useState("");
  const [docDate, setDocDate] = useState("");
  const [docName, setDocName] = useState("");

  const [docItLineNo, setDocItLineNo] = useState(0);
  const [docItBatchNo, setDocItBatchNo] = useState("");
  const [docItName, setDocItName] = useState("");
  const [docItCode, setDocItCode] = useState("");
  const [docUserScanQty, setDocUserScanQty] = useState(0);
  const [docScanQty, setDocScanQty] = useState(0);
  const [docGRNQty, setDocGRNQty] = useState(0);
  const [docDiffQty, setDocDiffQty] = useState(0);
  const [docFailQty, setDocFailQty] = useState(0);
  const [docItLocation, setDocItLocation] = useState("");
  const [docItExp, setDocItExp] = useState("");
  const [docItStore, setDocItStore] = useState("");
  const [docItRemark, setDocItRemark] = useState([]);
  const [inpDocItRemark, setInpDocItRemark] = useState([]);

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

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    handleStop();
    setOpen(false);
  };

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

  const [openBrokenInfo, setOpenBrokenInfo] = React.useState(false);
  const handleOpenBrokenInfo = () => setOpenBrokenInfo(true);
  const handleCloseBrokenInfo = () => {
    //handleStop();
    setOpenBrokenInfo(false);
  };

  const [isAlert, setIsAlert] = useState(false);
  const handleClose3 = () => {
    //handleStop();
    setIsAlert(false);
  };

  const [conn, setConn] = React.useState("");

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

  const handleFailQtyChange = (e: any) => {
    console.log(e.target.value);
    if (e.target.value > docUserScanQty) {
      setMsgAlert("จำนวนชำรุดเกินกว่าจำนวนที่scan");
      setOpenAlert(true);
    } else {
      setDocFailQty(e.target.value);
    }
  };

  const handleRemarkChange = (e: any) => {
    console.log(e.target.value);
    setDocItRemark(e.target.value);
  };

  const handleQrChange2 = (e: any) => {
    console.log(e.target.value);
    setQrCode2(e.target.value);
  };

  const onNewScanResult = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults(decodedResult);
    setQrCode(decodedResult.result.text);
    handleClose();
    //getStock(decodedResult.result.text);
  };

  const onNewScanResult2 = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults2(decodedResult);
    setQrCode2(decodedResult.result.text);
    handleClose2();
    //getTotal(docNum, qrcode2, docItBatchNo);
    postItems(decodedResult.result.text);
    //getStock(decodedResult.result.text);
  };

  const handleCloseLoading = () => {
    setLoading(false);
  };

  const apiEndpoint = process.env.BASE_URL + "/Receipt";
  const [showData, setShowData] = useState(false);

  const onTagsChange = (event: any, values: any) => {
    console.log("onTagsChange :: " + JSON.stringify(values));
    if (values) {
      setDocItRemark(values);
    } else {
      setDocItRemark([]);
    }
  };

  const getDoc = () => {
    setLoading(true);
    setShowData(false);
    //console.log('conn :: ',conn)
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
        console.log("data :: " + JSON.stringify(response.data));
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

  const getFailRemark = () => {
    setLoading(true);
    setShowData(false);
    //console.log('conn :: ',conn)
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/FailRemark",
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
        console.log("data :: " + JSON.stringify(response.data));
        setDataRemark(response.data.data);
        setLoading(false);
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        //setShowData(false);
      });
  };

  const getDocDetail = (DocNum: string) => {
    setLoading(true);
    setShowData(false);
    setIsAlert(false);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Doc/" + DocNum + "/" + user,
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
        if (
          JSON.stringify(response.data.data) != null &&
          response.data.data.length > 0
        ) {
          if (response.data.data[0].Details != null) {
            console.log(
              "data detail :: " + JSON.stringify(response.data.data[0].Details)
            );
            setDataDoc(response.data.data[0].Details);
          } else {
            setDataDoc([]);
          }
          setIsStep2(true);
          setIsStep1(false);
          setIsStep3(false);
          setDocNum(response.data.data[0].DocNum);
          setDocDate(response.data.data[0].DocDate);
          setDocName(response.data.data[0].VendorName);
          setDocItCode("");
          setDocItBatchNo("");
        } else {
          setIsAlert(true);
        }
        setLoading(false);

        setShowData(true);
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        //setShowData(false);
      });
  };

  const getTotal = (DocNum: string, ItemCode: string, BatchNo: string) => {
    setLoading(true);
    //setShowData(false);
    setIsAlert(false);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Line",
      //url: apiEndpoint + "/Line/" + DocNum + "/" + ItemCode + "/" + BatchNo,
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: conn,
      },
      data: {
        DocNum: DocNum,
        ItemCode: ItemCode,
        BatchNo: BatchNo,
      },
    };
    axios
      .request(config)
      .then(function (response) {
        console.log("total data :: " + JSON.stringify(response.data.data));
        if (
          JSON.stringify(response.data.data) != null &&
          response.data.data.length > 0
        ) {
          setDocScanQty(response.data.data[0].ScanedQty);
          setDocGRNQty(response.data.data[0].GRNQty);
          setDocDiffQty(response.data.data[0].DiffQty);
          //setIsStep3(true);
        } else {
          //setIsAlert(true);
        }
        setLoading(false);
        //setShowData(true);
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        //setShowData(false);
      });
  };

  const postItems = (QrCode: string) => {
    setLoading(true);
    setIsAlert(false);

    //QrCode = "0033550104-SC_20231025-01_2_31/08/2023_22/06/2023";
    //setDocNum("231010001");

    let data = JSON.stringify({
      DocNum: docNum,
      UserCode: user,
      QRCode: QrCode,
    });

    console.log("data :: " + JSON.stringify(data));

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
        console.log(JSON.stringify(response.data.data));
        setLoading(false);
        if (response.data.data.success) {
          setDataDoc(response.data.data.Details);
          const arr_qr = QrCode.split("_");
          if (arr_qr.length > 2) {
            //getTotal('231010001', arr_qr[0], arr_qr[1]);
            getTotal(docNum, arr_qr[0], arr_qr[1]);
            setSnStyle("success");
            //setMsgSN("Scan Completed.");
            setDocItCode(arr_qr[0]);
            setDocItBatchNo(arr_qr[1]);
            setMsgSN(response.data.data.errorMsg);
            setOpenSN(true);
          } else {
            setMsgAlert("ไม่มี Document number หรือ Batch Number");
            setOpenAlert(true);
            setSnStyle("error");
            setMsgSN("Scan Incompleted.");
            setOpenSN(true);
          }
        } else {
          setMsgAlert(response.data.data.errorMsg);
          setOpenAlert(true);
          setSnStyle("error");
          setMsgSN("Scan Incompleted.");
          setOpenSN(true);
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const delItems = (DocNum: string, ItemCode: string, BatchNo: string) => {
    setLoading(true);
    setIsAlert(false);

    console.log("DocNum :: ", DocNum);

    /* let data = JSON.stringify({
      "DocNum": DocNum,
      "ItemCode": ItemCode,
      "BatchNo": BatchNo,
      "UserCode": user,
    }); */
    let data = JSON.stringify({
      DocNum: DocNum,
      ItemCode: ItemCode,
      BatchNo: BatchNo,
      UserCode: user,
    });

    console.log("data :: " + data);

    //console.log("DocNum :: " + JSON.stringify(DocNum));
    //console.log("ItemCode :: " + JSON.stringify(ItemCode));
    //console.log("BatchNo :: " + JSON.stringify(BatchNo));

    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      url: apiEndpoint,
      headers: {
        "Content-Type": "application/json",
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
          setDataDoc(response.data.data.Details);
          getTotal(docNum, ItemCode, BatchNo);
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
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const putItems = () => {
    setLoading(true);
    let d: any[] = [];
    for (let i = 0; i < dataDoc.length; i++) {
      const a: any = {
        ItemCode: dataDoc[i].ItemCode,
        BatchNo: dataDoc[i].BatchNo,
        FailQty: dataDoc[i].FailQty,
        Remark: dataDoc[i].Remark,
      };
      d.push(a);
    }
    console.log("data :: " + JSON.stringify(d));
    let data = JSON.stringify({
      DocNum: docNum,
      UserCode: user,
      Details: d,
    });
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
      .then((response) => {
        console.log(JSON.stringify(response.data.data));
        if (response.data.data.success) {
          setSnStyle("success");
          setMsgSN(
            "Stock Transfer is successfully. SapDocNo='" +
              response.data.data.sapdocno +
              "'"
          );
          setIsStep1(true);
          setIsStep2(false);
          setQrCode("");
          setLoading(false);
          setSnStyle("success");
          setMsgSN("Save Completed.");
          setOpenSN(true);
        } else {
          setMsgAlert(
            "Stock Transfer is Unsuccessfully. (" +
              response.data.data.error +
              ")"
          );
          setOpenAlert(true);
        }
      })
      .catch((error) => {
        console.log(error);
        setIsStep1(true);
        setIsStep2(false);
        setQrCode("");
        setLoading(false);
      });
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
    getDocDetail(params.row.DocNum);
    //getTotal(params.row.DocNum,qrcode2,batNo)
  };

  const handleRowClick2: GridEventListener<"rowClick"> = (params: any) => {
    getTotal(docNum, params.row.ItemCode, params.row.BatchNo);
    console.log("params :: ", JSON.stringify(params.row));
    setDocItCode(params.row.ItemCode);
    setDocItBatchNo(params.row.BatchNo);
    setDocUserScanQty(params.row.ScanedQty);
    //setDocScanQty(params.row.FailQty);
    console.log("user scan :: ");
    const sprm = params.row.Remark.split(" | ");
    console.log("sprm::", sprm);
    let data_arr: any = [];
    for (let j = 0; j < sprm.length; j++) {
      for (let i = 0; i < dataRemark.length; i++) {
        const js: any = dataRemark[i];
        //console.log('js['+i+']::',JSON.stringify(js));
        if (sprm[j] === js.name) {
          data_arr.push(js);
        }
      }
    }
    console.log("data_arr :: " + JSON.stringify(data_arr));
    setDocItRemark(data_arr);
    //setDocItRemark(params.row.Remark);
    setDocItLineNo(params.row.LineNo);
  };

  useEffect(() => {
    /* if (hasCookie("sScanner_conn")) {
      const cnn: any = getCookie("sScanner_conn");
      setConn(cnn);
    } else {
      push("/");
    } */
    console.log("conn :: ", conn);
    if (hasCookie("session")) {
      let session_json: any = "";
      session_json = getCookie("session");
      console.log("session_json :: ", session_json);
      setJ(JSON.parse(session_json));
    }
    setIsStep1(true);
    setIsStep2(false);
    getFailRemark();
    getDoc();
  }, []);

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
      field: "RefNo",
      headerName: "RefNo",
      width: 120,
      align: "center",
    },
    {
      field: "CardName",
      headerName: "CardName",
      width: 120,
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
      width: 200,
      align: "center",
    },
    {
      field: "ScanedQty",
      headerName: "ScanedQty",
      width: 120,
      align: "center",
    },
    {
      field: "FailQty",
      headerName: "FailQty",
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

  const onKeyEnter = (event: any) => {
    if (event.keyCode === 13) {
      console.log("enter");
    }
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
          height: 65,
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
                  id="qrcode"
                  label="Doc Number"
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
                    getDocDetail(qrcode);
                  }}
                  size="small"
                >
                  Open
                </Button> */}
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
                    if (isStep1) {
                      //getDetail(qrcode);
                      setDocNum(qrcode);
                      getDocDetail(qrcode);
                    }
                    if (isStep1) {
                    }
                    /* if (isStep1) {
                    getDetail(qrcode);
                    setDocNum(qrcode);
                    getDocDetail(qrcode);
                  }
                  if (isStep2) {
                    getItems(docNum, qrcode);
                    setItemNum(qrcode);
                  } */
                  }}
                  size="small"
                >
                  <SearchIcon />
                </Button>

                {/*  <Button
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
              </div>
            </Box>
          )}
          {isStep2 && (
            <Box component="form" noValidate sx={{ mt: 0 }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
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
                        await postItems(qrcode2);
                        setQrCode2("");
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
                      //handleClickAdvanced2();
                    }}
                    size="small"
                    style={{ minWidth: 90 }}
                    //disabled={!isStep3}
                  >
                    <DocumentScannerIcon />
                    &nbsp;Scan
                  </Button>
                </div>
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
                <Typography
                  id="transition-modal-description"
                  sx={{ mt: 2 }}
                  component="span"
                >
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
                <Typography
                  id="transition-modal-description"
                  sx={{ mt: 2 }}
                  component="span"
                >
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
            <Box sx={{ height: 540 }}>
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
            <Box sx={{ height: 370 }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: 15,
                }}
              >
                <div style={{ display: "flex", flexDirection: "row" }}>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="doc_num_d"
                    label="Doc Number"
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
                    value={docNum}
                  />
                  <TextField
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
                  />
                </div>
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
                sx={{ flex: 5, marginTop: 0 }}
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
                id="GRNQty"
                label="GRNQty"
                name="GRNQty"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ flex: 5, marginTop: 0 }}
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                value={docGRNQty}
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
                sx={{ flex: 5, marginTop: 0 }}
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
                marginLeft: 8,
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
                  backgroundColor: "red",
                  width: 80,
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
                  backgroundColor: "orange",
                  width: 80,
                }}
                onClick={() => {
                  if (docItCode != "" && docItBatchNo != "") {
                    setOpenBrokenInfo(true);
                  } else {
                    setMsgAlert("กรุณาเลือก item ในตารางก่อน");
                    setOpenAlert(true);
                  }
                }}
                size="small"
              >
                <BrokenImageIcon />
                &nbsp;ชำรุด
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
              component="span"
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
              component="span"
            >
              Item Delete Confirm
            </Typography>
            <Typography
              id="transition-modal-description"
              sx={{ mt: 2 }}
              component="span"
            >
              Do you want to delete itemcode {docItCode}?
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
                  //console.log('del click :: ',docNum)
                  delItems(docNum, docItCode, docItBatchNo);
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
        open={openBrokenInfo}
        onClose={handleCloseBrokenInfo}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openBrokenInfo}>
          <Box sx={style}>
            <Typography
              id="transition-modal-title"
              variant="h6"
              component="span"
            >
              สินค้าชำรุด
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
                  id="failQty"
                  label="จำนวน"
                  name="failQty"
                  //inputRef={item_code}
                  autoFocus
                  size="small"
                  sx={{ flex: 5, marginTop: 0 }}
                  inputProps={{
                    style: {
                      height: "15px",
                    },
                  }}
                  value={docFailQty}
                  onChange={handleFailQtyChange}
                  type="number"
                />
              </div>
            </Typography>
            <Typography
              id="transition-modal-description"
              sx={{ mt: 1 }}
              component="span"
            >
              <div>
                {/* <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="failRemark"
                  label="Remark"
                  name="failRemark"
                  //inputRef={item_code}
                  autoFocus
                  //size="small"
                  sx={{ flex: 5, marginTop: 0 }}
                  // inputProps={{
                  //   style: {
                  //     height: "15px",
                  //   },
                  // }}
                  value={docItRemark}
                  onChange={handleRemarkChange}
                  multiline
                  rows={4}
                /> */}
                <Autocomplete
                  multiple
                  fullWidth
                  value={docItRemark || []}
                  //inputValue={inpDocItRemark || ""}
                  id="checkboxes-tags"
                  options={dataRemark}
                  disableCloseOnSelect
                  filterSelectedOptions
                  getOptionLabel={(option: any) => option.name}
                  renderTags={(tagValue, getTagProps) => {
                    return tagValue.map((option: any, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={option.name}
                        label={option.name}
                      />
                    ));
                  }}
                  renderOption={(props, option: any, { selected }) => {
                    return (
                      <li {...props} key={option.name}>
                        <Checkbox
                          icon={icon}
                          checkedIcon={checkedIcon}
                          style={{ marginRight: 8 }}
                          checked={selected}
                          key={option}
                        />
                        {option.name}
                      </li>
                    );
                  }}
                  //style={{ width: 500 }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Remark"
                      //placeholder="Remark"
                    />
                  )}
                  onChange={onTagsChange}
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
                  for (let i = 0; i < dataDoc.length; i++) {
                    if (
                      dataDoc[i].ItemCode == docItCode &&
                      dataDoc[i].BatchNo == docItBatchNo
                    ) {
                      dataDoc[i].FailQty = docFailQty;
                      let doc = "";
                      for (let j = 0; j < docItRemark.length; j++) {
                        const rm: any = docItRemark[j];
                        if (j > 0) {
                          doc = doc + " | ";
                        }
                        doc = doc + rm.name;
                      }
                      dataDoc[i].Remark = doc;
                    }
                  }
                  setDataDoc(dataDoc);
                  handleCloseBrokenInfo();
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
                  handleCloseBrokenInfo();
                }}
                sx={{
                  margin: 2,
                  padding: 2,
                  height: 30,
                  width: 100,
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
            <Typography
              id="transition-modal-title"
              variant="h6"
              component="span"
            >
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
    </div>
  );
}
