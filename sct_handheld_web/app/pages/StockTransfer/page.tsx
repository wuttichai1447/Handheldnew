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
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import { blue, red, grey, orange, indigo, green } from "@mui/material/colors";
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
import NotInterestedIcon from "@mui/icons-material/NotInterested";
import SendIcon from "@mui/icons-material/Send";
import WarningIcon from "@mui/icons-material/Warning";
//import { withStyles } from "@material-ui/core/styles";

import {
  DataGrid,
  GridColDef,
  GridRowsProp,
  GridEventListener,
  GridRowId,
} from "@mui/x-data-grid";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";

//import { useCookies } from "next-client-cookies";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
import { useRouter } from "next/navigation";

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

const ColorButton2 = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(green[500]),
  backgroundColor: green[500],
  "&:hover": {
    backgroundColor: green[700],
  },
  width: "100%",
}));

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

export default function Page(props: any) {
  const [user, setUser] = useState("");
  const [j, setJ]: any = useState({});
  //let session_json: any = "";
  //const cookies = useCookies();
  let mydata: GridRowsProp[] = [];

  //let getUserfromLocalStorage:any = null;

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

  const [row, setRow]: any = useState([]);

  const [conn, setConn] = React.useState("");
  const { push } = useRouter();

  const [showData, setShowData] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [decodedResults, setDecodedResults] = useState([]);
  const [decodedResults2, setDecodedResults2] = useState([]);
  const [decodedResults3, setDecodedResults3] = useState([]);
  const [rowSelected, setRowSelected]: any = useState([]);
  const [qrcode, setQrCode] = useState("");
  const [qrcode2, setQrCode2] = useState("");
  const [qrcode3, setQrCode3] = useState(""); // for location scanner
  const [transferOriginalBin, setTransferOriginalBin] = useState("");
  const [transferOriginalBin_txt, setTransferOriginalBin_txt] = useState("");
  const [transferBin, setTransferBin] = useState("");
  const [transferBin_txt, setTransferBin_txt] = useState("");
  const [postCount, setPostCount] = useState(0);
  const [postSuccess, setPostSuccess] = useState(false);
  const [rowSelectedData, setrowSelectedData] = useState([
    {
      location: "",
      batchNum: "",
    },
  ]);

  const handleRowClick: GridEventListener<"rowClick"> = (params: any) => {
    //setMessage(`Movie "${params.row.title}" clicked`);
    //setQrCode(params.row.DocNum);
    console.log("params :: " + JSON.stringify(params.row));
    //setDocType(params.row.DocType);
    //getDocDetail(params.row.DocNum, params.row.DocType, params.row.DocDate);
    setRow([params.row]);
    //setShowData(true);
    //handleCloseSelect();
  };

  const columns: GridColDef[] = [
    {
      field: "ItemCode",
      headerName: "ItemCode",
      width: 150,
      align: "center",
    },
    {
      field: "ItemName",
      headerName: "ItemName",
      width: 200,
      align: "center",
    },
    {
      field: "LotNo",
      headerName: "LotNo",
      width: 120,
      align: "center",
    },
    {
      field: "Quantity",
      headerName: "Quantity",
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
      field: "FromLocation",
      headerName: "FromLocation",
      width: 150,
      align: "center",
    },
    /* {
      field: "DefaultLocation",
      headerName: "DefaultLocation",
      width: 120,
      align: "center",
    }, */
    /*  {
      field: "quantity",
      headerName: "Qty",
      width: 120,
      align: "center",
    },
    {
      field: "batchNum",
      headerName: "Batch No.",
      width: 120,
      align: "center",
    },
    {
      field: "unit",
      headerName: "Unit",
      width: 120,
      align: "center",
    }, */
  ];
  //const [name, setName] = useState("");
  //const [totalqty, setTotalQty] = useState("");
  const [data, setData] = useState([
    {
      location: "",
      quantity: "",
    },
  ]);
  const [data2, setData2] = useState([
    {
      location: "",
      quantity: "",
    },
  ]);
  const [dataBin, setDataBin] = useState([{ BinCode: "" }]);
  const [dataBin2, setDataBin2] = useState([{ BinCode: "" }]);
  const [dataHeader, setDataHeader] = useState({
    itemCode: "",
    itemName: "",
  });

  const [openSN, setOpenSN] = useState(false);
  const handleCloseSN = () => {
    setOpenSN(false);
  };

  const [opencfm, setOpencfm] = useState(false);
  const handleClosecfm = () => {
    setOpencfm(false);
  };

  const [msgSN, setMsgSN] = useState("");
  const [snStyle, setSnStyle] = useState("success");
  const onNewScanResult = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults(decodedResult);
    if (decodedResult.result.text && decodedResult.result.text != "") {
      setQrCode(decodedResult.result.text);
      handleClose();

      if (qrcode3 && qrcode3 != "") {
        postStockTransfer({
          Location: qrcode3,
          QRCode: decodedResult.result.text,
        });
      } else {
        setSnStyle("error");
        setMsgSN("กรุณาใส่ Location Code หรือ สแกน Location เพื่อทำรายการ.");
        setOpenSN(true);
      }
    } else {
      /* setMsgAlert("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
      setOpenAlert(true); */
      setSnStyle("error");
      setMsgSN("กรุณาใส่ Code หรือ สแกน QRCode เพื่อทำรายการ.");
      setOpenSN(true);
    }
  };

  const onNewScanResult2 = (decodedText: any, decodedResult: any) => {
    console.log("App [result]2", decodedResult.result.text);
    setDecodedResults2(decodedResult);
    setTransferBin_txt(decodedResult.result.text);
    setTransferBin(decodedResult.result.text);
    handleClose2();
  };

  const onNewScanResult3 = (decodedText: any, decodedResult: any) => {
    console.log("App [result]", decodedResult.result.text);
    setDecodedResults(decodedResult);
    if (decodedResult.result.text && decodedResult.result.text != "") {
      setQrCode3(decodedResult.result.text);
      handleClose3();
      if (qrcode && qrcode != "") {
        postStockTransfer({
          Location: decodedResult.result.text,
          QRCode: qrcode,
        });
      } else {
        setSnStyle("error");
        setMsgSN("กรุณาใส่ Code หรือ สแกน QRCode เพื่อทำรายการ.");
        setOpenSN(true);
      }
    } else {
      /* setMsgAlert("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
      setOpenAlert(true); */
      setSnStyle("error");
      setMsgSN("กรุณาใส่ Location Code หรือ สแกน Location เพื่อทำรายการ.");
      setOpenSN(true);
    }
  };

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = React.useState(false);
  const [open2, setOpen2] = React.useState(false);
  const [open3, setOpen3] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    handleStop();
    setOpen(false);
  };

  const [openSelect, setOpenSelect] = React.useState(false);
  //const [open2, setOpen2] = React.useState(false);
  const handleOpenSelect = () => setOpenSelect(true);
  const handleCloseSelect = () => {
    setOpenSelect(false);
  };

  //const [rawBinData, setRawBinData] = useState([]);

  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => {
    handleStop();
    setOpen2(false);
  };

  const handleOpen3 = () => setOpen3(true);
  const handleClose3 = () => {
    handleStop();
    setOpen3(false);
  };

  const handleCloseDescription = () => {
    setShowDescription(false);
  };

  const handleCloseLoading = () => {
    setLoading(false);
  };

  const handleQrChange = (e: any) => {
    console.log(e.target.value);
    setQrCode(e.target.value);
  };

  const handleQrChange3 = (e: any) => {
    console.log(e.target.value);
    setQrCode3(e.target.value);
  };

  const getStock = (code: string) => {
    if (code != "") {
      setLoading(true);
      setShowData(false);
      let data = {
        Code: code,
      };

      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: apiEndpoint + "/StockOnHand",
        headers: {
          ContentType: "application/json; charset=utf-8",
          Accept: "application/json",
          "Content-Type": "application/json",
          //endpoint: conn,
        },
        data: data,
      };
      //console.log("url :: ", apiEndpoint + "/StockOnHand");
      //console.log("data :: ", data);
      axios
        //.post(apiEndpoint + "/StockOnHand", data)
        .request(config)
        .then(function (response) {
          console.log("data :: " + JSON.stringify(response.data.data));
          setLoading(false);
          //console.log("length :: ", response.data.data.length);
          if (response.data.data && response.data.data.length > 0) {
            /* if (response.data.data.length > 1) {
              setData2(response.data.data);
              handleOpenSelect();
            } else {
              postStockTransfer(response.data.data[0]);
            } */
            /* for (let i = 0; i < response.data.data.length; i++) {
              if (response.data.data[i].Location === qrcode3) {
                postStockTransfer(response.data.data[i]);
              }
            } */
          } else {
            //setData([]);
            //setShowData(true);
            setSnStyle("warning");
            setMsgSN("ไม่พบรายการ.");
            setOpenSN(true);
          }

          //console.log("data :: " + JSON.stringify(response.data));

          //setShowData(true);
          //setQrCode(qrcode);
          //item_name = response.data[0].itemName;
        })
        .catch(function (error) {
          console.log(error);
          setLoading(false);
          setShowData(false);
        });
    } else {
      //setMsgAlert("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
      //setOpenAlert(true);
      setSnStyle("error");
      setMsgSN("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
      setOpenSN(true);
    }
  };

  const DeleteStockTransfer = (mydata: any) => {
    setLoading(true);
    const data = {
      itemCode: mydata.ItemCode,
      lotNo: mydata.LotNo,
      user: user,
    };
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    };
    console.log("data::" + JSON.stringify(data));
    let config = {
      method: "delete",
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
      .then(function (response) {
        console.log("response data :: " + JSON.stringify(response.data.data));
        postStockTransfer({ Location: qrcode3, QRCode: qrcode });
        /* if (response.data.data.success) {
          setData(response.data.data.Details);
          setShowData(true);
          setLoading(false);
          setPostSuccess(true);
        } else {
          setSnStyle("error");
          setMsgSN("มีบางอย่างผิดพลาด.");
          setOpenSN(true);
          setLoading(false);
        } */
      })
      .catch(function (error) {
        console.log(error.message);
        setLoading(false);
      });
  };

  const postStockTransfer = (mydata: any) => {
    setLoading(true);
    const data = {
      QRCode: mydata.QRCode,
      //Quantity: mydata.Quantity,
      FromLocation: mydata.Location,
      UserCode: user,
    };
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    };
    console.log("data::" + JSON.stringify(data));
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
      .then(function (response) {
        console.log("response data :: " + JSON.stringify(response.data.data));
        //console.log(response.data.data);
        if (response.data.data.success) {
          setData(response.data.data.Details);
          setShowData(true);
          setLoading(false);
          setPostSuccess(true);
        } else {
          setSnStyle("error");
          setMsgSN("มีบางอย่างผิดพลาด.");
          setOpenSN(true);
          setLoading(false);
        }
      })
      .catch(function (error) {
        console.log(error.message);
        setLoading(false);
      });
  };

  const putStockTransfer = () => {
    setLoading(true);
    let data = {
      userCode: user,
      transferBin: transferBin,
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
            "Stock Transfer is successfully. SapDocNo='" +
              response.data.data.sapdocno +
              "'"
          );
          setOpenSN(true);
          setLoading(false);
          setShowData(false);
          setData([]);
          setQrCode("");
          setQrCode3("");
          setShowDescription(false);
        } else {
          setMsgAlert(
            "Stock Transfer is Unsuccessfully. (" +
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

  const handleChange = (event: SelectChangeEvent) => {
    setTransferBin(event.target.value);
    setTransferBin_txt(event.target.value);
  };

  const handleQrChange2 = (e: any) => {
    console.log("Search value:", e.target.value);
    setTransferBin_txt(e.target.value);

    try {
      if (e.target.value === "") {
        setDataBin(dataBin2);
      } else {
        var arr: { BinCode: any }[] = [];
        dataBin2.map((data) => {
          if (data.BinCode.indexOf(e.target.value) !== -1) {
            arr.push(data);
          }
        });
        setDataBin(arr);
        //setQrCode2(arr[0].BinCode);
        if (arr && arr[0]) {
          setTransferBin(arr[0].BinCode);
        }
      }
    } catch (error) {
      console.error("Error during search in data :", error);
    }
  };

  const handleSearch = async (value: string) => {
    console.log("Search value:", value);

    try {
      if (value === "") {
        setDataBin(dataBin2);
      } else {
        var arr: { BinCode: any }[] = [];
        dataBin2.map((data) => {
          if (data.BinCode.indexOf(value) !== -1) {
            arr.push(data);
          }
        });
        setDataBin(arr);
        setQrCode2(arr[0].BinCode);
      }
    } catch (error) {
      console.error("Error during search in data :", error);
    }
  };

  const apiEndpoint = process.env.BASE_URL + "/StockTransfer";

  const getBin = () => {
    setLoading(true);
    setShowData(false);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Bin2",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        // endpoint: getCookie("sScanner_conn"),
      },
      data: {},
    };
    axios
      .request(config)
      .then(function (response) {
        //console.log("data bin :: " + JSON.stringify(response.data.data));
        //let dd: any = [];
        console.log("respose 2 :: ", JSON.stringify(response.data.data));
        if (response.data.data && response.data.data.length > 0) {
          for (let i = 0; i < response.data.data.length; i++) {
            response.data.data[i].id = i + 1;
          }
          setDataBin(response.data.data);
          setDataBin2(response.data.data);
        }

        setLoading(false);
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        //setShowData(false);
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
    getBin();
  }, []);

  const columns2: GridColDef[] = [
    /* {
      field: "itemCode",
      headerName: "Code",
      width: 120,
      align: "center",
    },
    {
      field: "batchNum",
      headerName: "Batch No.",
      width: 120,
      align: "center",
    }, */
    {
      field: "Location",
      headerName: "Bin Location",
      width: 200,
      align: "center",
    },
    /* {
      field: "itemName",
      headerName: "Name",
      width: 120,
      align: "center",
    }, */
    {
      field: "Quantity",
      headerName: "Quantity",
      width: 120,
      align: "center",
    },
    /*   {
      field: "unit",
      headerName: "Unit",
      width: 120,
      align: "center",
    }, */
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
          height: 150,
        }}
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
          <Box component="form" noValidate sx={{ mt: -0.5 }}>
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
                id="location1"
                label="Location"
                name="location1"
                //inputRef={item_code}
                autoFocus
                size="small"
                sx={{ flex: 5, marginTop: 0 }}
                inputProps={{
                  style: {
                    height: "15px",
                  },
                }}
                value={qrcode3}
                onChange={handleQrChange3}
                onKeyDown={async (e) => {
                  console.log(e.key);
                  if (e.key === "Enter") {
                    e.preventDefault();
                    //await postItems(qrcode2);
                    //setQrCode2("");
                    if (qrcode && qrcode != "" && qrcode3 && qrcode3 != "") {
                      postStockTransfer({ Location: qrcode3, QRCode: qrcode });
                    } else {
                      /* setMsgAlert(
                        "กรุณาใส่ Code หรือ สแกน QrCode ให้ครบเพื่อทำรายการ."
                      );
                      setOpenAlert(true); */

                      setSnStyle("error");
                      setMsgSN("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
                      setOpenSN(true);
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
                  if (qrcode3 && qrcode3 != "") {
                    
                  } else {
                    setMsgAlert("กรุณาใส่ Code เพื่อทำรายการ.");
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
                sx={{ mt: 0, mb: 1, flex: 1, marginLeft: 3, padding: 0 }}
                onClick={() => {
                  handleOpen3();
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
              <TextField
                margin="normal"
                required
                fullWidth
                id="qrcode1"
                label="QrCode"
                name="qrcode1"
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
                    if (qrcode && qrcode != "" && qrcode3 && qrcode3 != "") {
                      postStockTransfer({ Location: qrcode3, QRCode: qrcode });
                    } else {
                      /* setMsgAlert(
                        "กรุณาใส่ Code หรือ สแกน QrCode ให้ครบเพื่อทำรายการ."
                      );
                      setOpenAlert(true); */
                      setSnStyle("error");
                      setMsgSN("กรุณาใส่ Code หรือ สแกน QrCode เพื่อทำรายการ.");
                      setOpenSN(true);
                    }
                  }
                }}
              />
              <Button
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
              </Button>
            </div>
          </Box>
          <Box component="form" noValidate sx={{ mt: 0 }}>
            <div
              style={{
                width: "100%",
              }}
            >
              <Button
                variant="contained"
                sx={{
                  mt: 1,
                  mb: 1,
                  marginLeft: 1,
                  backgroundColor: "green",
                  width: 200,
                }}
                onClick={() => {
                  if (qrcode && qrcode != "" && qrcode3 && qrcode3 != "") {
                    postStockTransfer({ Location: qrcode3, QRCode: qrcode });
                  } else {
                    /* setMsgAlert("กรุณาใส่ Code เพื่อทำรายการ.");
                    setOpenAlert(true); */
                    setSnStyle("error");
                    setMsgSN("กรุณาใส่ Code เพื่อทำรายการ.");
                    setOpenSN(true);
                  }
                }}
                size="small"
              >
                <SearchIcon /> Search
              </Button>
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
            open={showDescription}
            onClose={handleCloseDescription}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={showDescription}>
              <Box sx={style}>
                <Typography variant="h5" gutterBottom>
                  <SendIcon />
                  &nbsp;Transfer
                </Typography>
                {/*<div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: 2,
                  }}
                >
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="qrcode2"
                    label="Code"
                    name="qrcode2"
                    //inputRef={item_code}
                    autoFocus
                    size="small"
                    sx={{ flex: 1, marginTop: 0 }}
                    inputProps={{
                      style: {
                        height: "15px",
                      },
                    }}
                    value={qrcode}
                  />
                  </div> */}

                <div
                  style={{
                    border: "1px solid grey",
                    borderRadius: 5,
                    marginTop: 14,
                    padding: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      marginTop: 2,
                    }}
                  >
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="to_location_f"
                      label="To Location QrCode"
                      name="to_location_f"
                      //inputRef={item_code}
                      autoFocus
                      size="small"
                      sx={{ flex: 5, marginTop: 0 }}
                      inputProps={{
                        style: {
                          height: "15px",
                        },
                      }}
                      value={transferBin_txt}
                      onChange={handleQrChange2}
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
                      marginTop: 2,
                    }}
                  >
                    <FormControl sx={{ flex: 1 }}>
                      <InputLabel
                        id="demo-simple-select-label"
                        style={{ marginTop: 0 }}
                      >
                        To Location
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={transferBin}
                        label="To Location"
                        onChange={handleChange}
                        sx={{ height: 45 }}
                      >
                        {dataBin.map((bin: any) => (
                          <MenuItem key={bin.id} value={bin.BinCode}>
                            {bin.BinCode}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </div>
                </div>
                <div
                  style={{
                    border: "1px solid grey",
                    borderRadius: 5,
                    marginTop: 14,
                    padding: 10,
                  }}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 0, mb: 0, flex: 1 }}
                    onClick={() => {
                      putStockTransfer();
                    }}
                    size="small"
                    disabled={!postSuccess}
                  >
                    <SaveIcon />
                    &nbsp;Save
                  </Button>
                </div>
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
            open={open3}
            onClose={handleClose3}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={open3}>
              <Box sx={style}>
                <Typography id="transition-modal-description" sx={{ mt: 2 }}>
                  <Grid component="span">
                    <Scanner
                      fps={10}
                      qrbox={{ width: 250, height: 250 }}
                      disableFlip={false}
                      qrCodeSuccessCallback={onNewScanResult3}
                      handleClose={handleClose3}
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
                timeout: 1000,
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
          <Box sx={{ height: 480 }}>
            <DataGrid
              rows={data}
              columns={columns}
              getRowId={(row) => row.ItemCode}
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
          <Box>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                justifyItems: "center",
                marginTop: 30,
                //marginBottom:5,
                //margin: "auto",
              }}
            >
              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 0,
                  mb: 1,
                  flex: 1,
                  marginLeft: 2,
                  marginRight: 1,
                  backgroundColor: "blue",
                  width: 150,
                }}
                onClick={() => {
                  //console.log("row selected :: " + rowSelected);
                  //postStockTransfer(data);
                  setShowDescription(true);
                }}
                size="small"
              >
                <SendIcon />
                &nbsp;Transfer
              </Button>
              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 0,
                  mb: 1,
                  flex: 1,
                  marginLeft: 0,
                  marginRight: 1,
                  backgroundColor: "red",
                  width: 150,
                }}
                onClick={() => {
                  console.log("row::", JSON.stringify(row));
                  if (row && row.length > 0) {
                    setOpencfm(true);
                  } else {
                    setSnStyle("error");
                    setMsgSN("กรุณาเลือกข้อมูลเพื่อลบรายการ.");
                    setOpenSN(true);
                  }
                }}
                size="small"
              >
                <DeleteOutlineIcon />
                &nbsp;Delete
              </Button>
              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 0,
                  mb: 1,
                  flex: 1,
                  //marginLeft: 10,
                  marginRight: 2,
                  backgroundColor: "grey",
                  //width: 200,
                }}
                onClick={() => {
                  setShowData(false);
                  setData([]);
                  setQrCode("");
                  setQrCode3("");
                }}
                size="small"
              >
                <NotInterestedIcon />
                &nbsp;Clear
              </Button>
            </div>
          </Box>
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
          <Box sx={style} textAlign={"center"}>
            <Typography
              id="transition-modal-title"
              variant="h6"
              component="span"
            >
              {/*<WarningIcon />*/}
              &nbsp;sScanner Alert.
              <br />
            </Typography>
            <Typography
              id="transition-modal-description"
              sx={{ mt: 2 }}
              color="red"
              component="span"
            >
              {msgAlert}
            </Typography>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: 0,
              }}
            >
              <ColorButton5
                variant="contained"
                startIcon={<DoNotDisturbIcon />}
                onClick={() => {
                  handleCloseAlert();
                }}
                sx={{
                  margin: 1,
                  padding: 2,
                  height: 30,
                  width: 100,
                  marginTop: 3,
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
        open={openSelect}
        onClose={handleCloseSelect}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openSelect}>
          <Box sx={style}>
            <Typography
              id="transition-modal-title"
              variant="h6"
              component="span"
            >
              &nbsp;sScanner Select Location.
            </Typography>
            <Typography
              id="transition-modal-description"
              sx={{ mt: 2 }}
              color="red"
              component="span"
            >
              <Box sx={{ height: 300 }}>
                <DataGrid
                  rows={data2}
                  columns={columns2}
                  getRowId={(row) => row.Location}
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
                startIcon={<SaveIcon />}
                onClick={() => {
                  //setShowData(true);
                  postStockTransfer(row);
                  handleCloseSelect();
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
                  setShowData(false);
                  setData([]);
                  handleCloseSelect();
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
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={opencfm}
        onClose={handleClosecfm}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={opencfm}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              <h4>Confirm Delete</h4>
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Do you want to Delete Item ?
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
                  DeleteStockTransfer(row[0]);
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
                  handleClosecfm();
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
}
