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

import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import SearchIcon from "@mui/icons-material/Search";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import BackspaceIcon from "@mui/icons-material/Backspace";
import NotInterestedIcon from "@mui/icons-material/NotInterested";
import SendIcon from "@mui/icons-material/Send";
import WarningIcon from "@mui/icons-material/Warning";
import SaveIcon from "@mui/icons-material/Save";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Tooltip from "@mui/material/Tooltip";
import Drawer from '@mui/material/Drawer';
//import SearchIcon from "@mui/icons-material/Search";
//import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
//import StopCircleIcon from '@mui/icons-material/StopCircle';
//import CancelIcon from '@mui/icons-material/Cancel';

import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import React from "react";

import {
  DataGridPremium,
  GridAggregationModel,
  //GridColDef,
} from "@mui/x-data-grid-premium";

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
  GridActionsCellItem,
  GridColDef,
  GridEventListener,
  GridRenderCellParams,
  GridRowId,
  GridRowsProp,
  GridToolbar,
} from "@mui/x-data-grid";

//import { useCookies } from "next-client-cookies";
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
import { useRouter } from "next/navigation";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Autocomplete from "@mui/material/Autocomplete";
import {
  Avatar,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { Height } from "@mui/icons-material";
import Image from "next/image";
import { parse } from "path";
import { AnyARecord } from "dns";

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
  const [value, setValue] = React.useState("1");

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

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
    //setQrCode("");
  };

  const styles = {
    smallIcon: {
      width: 5,
      height: 5,
    },
  };

  /* const handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const onTagsChange = (event: any, values: any) => {
    console.log("onTagsChange :: " + JSON.stringify(values));
    if (values) {
      console.log("Location :: " + values.Location);
      setQrCode_location(values.Location);
      setInpQrCode_location(values.Location);
      //postStockCountLocation(docNum, values.Location);
      if (qrcode && qrcode != "") {
        //postStockCount(docNum, qrcode, values.Location);
      }
    } else {
      console.log("Location null :: " + values);
      setQrCode_location(values);
      setInpQrCode_location(values);
      //getDetail(docNum);
    }
  }; */

  const [som, setSom] = useState("");
  const handleSomChange = (event: SelectChangeEvent) => {
    //setAge(event.target.value);
  };

  const [openSN, setOpenSN] = useState(false);
  const handleCloseSN = () => {
    setOpenSN(false);
  };
  const [msgSN, setMsgSN] = useState("");
  const [snStyle, setSnStyle] = useState("success");

  const [isEdit, setIsEdit] = useState(false);

  /*   const [qrcode, setQrCode] = useState("");
  const [qrcode_location, setQrCode_location] = useState("");
  const [inpqrcode_location, setInpQrCode_location] = useState("");

  const [qrStateTxt, setQrStateTxt] = useState("");
  const [saveState, setSaveState] = useState("");
  const [decodedResults, setDecodedResults] = useState([]); */
  const [loading, setLoading] = useState(false);

  const [emps, setEmps] = useState([]);

  const [openDrawer, setOpenDrawer] = React.useState(false);
  const handleOpenDrawer = () => setOpenDrawer(true);
  const handleCloseDrawer = () => {
    setOpenDrawer(false);
  };

  const toggleDrawer = (newOpen: boolean) => () => {
    console.log("newOpen :: ", newOpen);
    setOpenDrawer(newOpen);
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    //handleStop();
    setOpen(false);
  };

  const [open2, setOpen2] = React.useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => {
    //handleStop();
    setOpen2(false);
  };

  const handleEditClick: GridEventListener<"rowClick"> = (params: any) => {
    //console.log("row ::", Number(id) - 1);
    /* setRows((prevRows) => {
        const rowToDuplicate = prevRows.find((row) => row.id === id)!;
        return [...prevRows, { ...rowToDuplicate, id: Date.now() }];
      }); */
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

  const [myRows, SetMyRows]: any = useState({});
  const [myRows2, SetMyRows2]: any = useState({});

  const handleRowClick: GridEventListener<"rowClick"> = (params: any) => {
    SetMyRows(params.row);
    setOpen2(true);
    //getItemImage(params.row);
  };

  const handleRowClick2: GridEventListener<"rowClick"> = (params: any) => {
    //SetMyRows(params.row);
    //console.log("rows :: ", params.row);
    //console.log("conditionData2 ::", JSON.stringify(conditionData2));
    //setOpen2(true);
    //getItemImage(params.row);
  };

  const handleCloseLoading = () => {
    setLoading(false);
  };

  const [issearchGroup, setIsSearchGroup] = useState(false);

  const [searchGroupData, setSearchGroupData] = useState<
    { FieldName: string; ShowName: string }[]
  >([]);
  const [searchGroupData_, setSearchGroup_Data] = useState<
    { FieldName: string; ShowName: string }[]
  >([]);
  const [GroupData, setGroupData] = useState([]);
  const [searchGroup, setSearchGroup] = useState("");

  const [searchField, setSearchField] = useState("");
  const [searchField_, setSearchField_] = useState("");
  const handleGroupChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setSearchGroup(event.target.value);
    getSearchGroup(event.target.value);
  };

  const handleFieldSearchChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setSearchField(event.target.value);
    setIsSelectedField(true);
  };

  const handleValueConditionChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    SetValueCondition(event.target.value);
    if (
      event.target.value.toString() === "1" ||
      event.target.value.toString() === "2" ||
      event.target.value.toString() === "3" ||
      event.target.value.toString() === "4" ||
      event.target.value.toString() === "6" ||
      event.target.value.toString() === "10" ||
      event.target.value.toString() === "11" ||
      event.target.value.toString() === "12" ||
      event.target.value.toString() === "13"
    ) {
      console.log("set event");
      setIs1(true);
      setIs2(false);
      setValueTo("");
    }
    if (
      event.target.value.toString() === "5" ||
      event.target.value.toString() === "14"
    ) {
      console.log("set event");
      setIs1(false);
      setIs2(false);
      setValueFrom("");
      setValueTo("");
    }
    if (
      event.target.value.toString() === "7" ||
      event.target.value.toString() === "8" ||
      event.target.value.toString() === "9"
    ) {
      console.log("set event");
      setIs1(true);
      setIs2(true);
    }
  };

  const [row, setRow] = useState<{
    id: number;
    ShowName: string;
    Condition: string;
    ValueFrom: string;
    ValueTo: string;
  }>();

  const [conditionData, setConditionData] = useState<
    {
      id: number;
      ShowName: string;
      Condition: string;
      ValueFrom: string;
      ValueTo: string;
    }[]
  >([]);

  const [conditionData2, setConditionData2] = useState<
    {
      id: number;
      ShowName: string;
      Condition: string;
      ValueFrom: string;
      ValueTo: string;
    }[]
  >([]);

  const [is1, setIs1] = useState(false);
  const [is2, setIs2] = useState(false);

  const apiEndpoint = process.env.BASE_URL + "/Items";

  const [showData, setShowData] = useState(false);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [isStep1, setIsStep1] = useState(false);
  const [isStep2, setIsStep2] = useState(false);
  const [isStep3, setIsStep3] = useState(false);

  /*   const [docNum, setDocNum] = useState("");
  const [itemNum, setItemNum] = useState("");
  const [docItBatchNo, setDocItBatchNo] = useState("");
  const [docItCode, setDocItCode] = useState("");
  const [docItLocation, setDocItLocation] = useState(""); */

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

  const [openConfirmClear1, setOpenConfirmClear1] = React.useState(false);
  const handleOpenConfirmClear1 = () => setOpenConfirmClear1(true);
  const handleCloseConfirmClear1 = () => {
    //handleStop();
    setOpenConfirmClear1(false);
  };

  const [openConfirmClear2, setOpenConfirmClear2] = React.useState(false);
  const handleOpenConfirmClear2 = () => setOpenConfirmClear2(true);
  const handleCloseConfirmClear2 = () => {
    //handleStop();
    setOpenConfirmClear2(false);
  };

  const [openConfirmDel1, setOpenConfirmDel1] = React.useState(false);
  const handleOpenConfirmDel1 = () => setOpenConfirmDel1(true);
  const handleCloseConfirmDel1 = () => {
    //handleStop();
    setOpenConfirmDel1(false);
  };

  const [ItemsData, setItemsData] = useState([]);

  const [ItemsNo, setItemsNo] = useState("");
  const onItemsNoChange = (e: any) => {
    console.log(e.target.value);
    setItemsNo(e.target.value);
  };

  const [PartNo, setPartNo] = useState("");
  const onPartNoChange = (e: any) => {
    console.log(e.target.value);
    setPartNo(e.target.value);
  };

  const [Desc, setDesc] = useState("");
  const onDescChange = (e: any) => {
    console.log(e.target.value);
    setDesc(e.target.value);
  };

  const [mfa, setMfa] = useState("");
  const onMfaChange = (e: any) => {
    console.log(e.target.value);
    setMfa(e.target.value);
  };

  const [rStandard, setRStandard] = useState("");
  const onRstandardChange = (e: any) => {
    console.log(e.target.value);
    setRStandard(e.target.value);
  };

  const [oem, setOem] = useState("");
  const onOemChange = (e: any) => {
    console.log(e.target.value);
    setOem(e.target.value);
  };

  const [extra, setExtra] = useState("");
  const onExtraChange = (e: any) => {
    console.log(e.target.value);
    setExtra(e.target.value);
  };

  const [iSize, setiSize] = useState("");
  const onISizeChange = (e: any) => {
    console.log(e.target.value);
    setiSize(e.target.value);
  };

  const getItemsByFilter = () => {
    setLoading(true);
    setItemsData([]);
    let data: any = [];
    console.log("ItemsNo :: " + ItemsNo);
    if (ItemsNo && ItemsNo != "") {
      data.push("ItemCode ='" + ItemsNo + "'");
    }
    console.log("PartNo :: " + PartNo);
    if (PartNo && PartNo != "") {
      data.push("U_Part_No ='" + PartNo + "'");
    }
    console.log("Desc :: " + Desc);
    if (Desc && Desc != "") {
      data.push("FrgnName like '%" + Desc + "%'");
    }
    console.log("mfg :: " + mfa);
    if (mfa && mfa != "") {
      data.push("U_Standard ='" + mfa + "'");
    }
    console.log("rStandard :: " + rStandard);
    if (rStandard && rStandard != "") {
      data.push("U_Mfg_PN ='" + rStandard + "'");
    }
    console.log("oem :: " + oem);
    if (oem && oem != "") {
      data.push("U_OEM_PN ='" + oem + "'");
    }
    console.log("extra :: " + extra);
    if (extra && extra != "") {
      data.push("U_Extra ='" + extra + "'");
    }
    console.log("iSize :: " + iSize);
    if (iSize && iSize != "") {
      data.push("U_Size ='" + iSize + "'");
    }
    console.log("SOMs :: " + SOMs);
    if (SOMs && SOMs != "") {
      data.push("U_SysOfMea ='" + SOMs.split(".")[0] + "'");
    }
    console.log("ItStandard :: " + ItStandard);
    if (ItStandard && ItStandard != "") {
      data.push("U_Standard ='" + ItStandard + "'");
    }
    console.log("ProductCategories :: " + ProductCategories);
    if (ProductCategories && ProductCategories != "") {
      data.push("U_Product_cate ='" + ProductCategories + "'");
    }
    console.log("Materials :: " + Materials);
    if (Materials && Materials != "") {
      data.push("U_Material ='" + Materials + "'");
    }
    console.log("Finisheds :: " + Finisheds);
    if (Finisheds && Finisheds != "") {
      data.push("U_Finished ='" + Finisheds + "'");
    }
    console.log("PatchCoatings :: " + PatchCoatings);
    if (PatchCoatings && PatchCoatings != "") {
      data.push("U_Patch_Coa ='" + PatchCoatings + "'");
    }
    console.log("conditionData :: ", JSON.stringify(conditionData));
    for (let i = 0; i < conditionData.length; i++) {
      if (Number(conditionData[i].Condition) === 1) {
        data.push(
          conditionData[i].ShowName + " = '" + conditionData[i].ValueFrom + "'"
        );
      }
      if (Number(conditionData[i].Condition) === 6) {
        data.push(
          conditionData[i].ShowName + " <> '" + conditionData[i].ValueFrom + "'"
        );
      }
      if (Number(conditionData[i].Condition) === 2) {
        data.push(
          conditionData[i].ShowName + " in '" + conditionData[i].ValueFrom + "'"
        );
      }
      if (Number(conditionData[i].Condition) === 3) {
        data.push(
          conditionData[i].ShowName +
          " like '%" +
          conditionData[i].ValueFrom +
          "%'"
        );
      }
      if (Number(conditionData[i].Condition) === 4) {
        data.push(
          conditionData[i].ShowName +
          " not like '%" +
          conditionData[i].ValueFrom +
          "%'"
        );
      }
      if (Number(conditionData[i].Condition) === 5) {
        data.push("ISNULL(" + conditionData[i].ShowName + ")");
      }
      if (Number(conditionData[i].Condition) === 14) {
        data.push("not ISNULL(" + conditionData[i].ShowName + ")");
      }
      if (Number(conditionData[i].Condition) === 7) {
        data.push(
          "(" +
          conditionData[i].ShowName +
          " = '" +
          conditionData[i].ValueFrom +
          "') or (" +
          +conditionData[i].ShowName +
          " = '" +
          conditionData[i].ValueTo +
          "')"
        );
      }
      if (Number(conditionData[i].Condition) === 8) {
        data.push(
          "(" +
          conditionData[i].ShowName +
          " = '" +
          conditionData[i].ValueFrom +
          "') and (" +
          +conditionData[i].ShowName +
          " = '" +
          conditionData[i].ValueTo +
          "')"
        );
      }
      if (Number(conditionData[i].Condition) === 9) {
        data.push(
          conditionData[i].ShowName +
          " BETWEEN '" +
          conditionData[i].ValueFrom +
          "' and '" +
          conditionData[i].ValueTo +
          "'"
        );
      }
      if (Number(conditionData[i].Condition) === 10) {
        data.push(
          conditionData[i].ShowName + " < '" + conditionData[i].ValueFrom + "'"
        );
      }
      if (Number(conditionData[i].Condition) === 11) {
        data.push(
          conditionData[i].ShowName + " <= '" + conditionData[i].ValueFrom + "'"
        );
      }
      if (Number(conditionData[i].Condition) === 12) {
        data.push(
          conditionData[i].ShowName + " > '" + conditionData[i].ValueFrom + "'"
        );
      }
      if (Number(conditionData[i].Condition) === 13) {
        data.push(
          conditionData[i].ShowName + " >= '" + conditionData[i].ValueFrom + "'"
        );
      }
    }
    console.log("body data :: " + data);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/SearchByFilter",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: { Conditions: data },
    };
    axios
      .request(config)
      .then(function (response) {
        console.log(
          "SearchByFilter data :: " + JSON.stringify(response.data.data)
        );
        setItemsData(response.data.data);
        setLoading(false);

        setSnStyle("success");
        setMsgSN("Searching found " + response.data.data.length + " rows");
        setOpenSN(true);

        setValue("2");
      })
      .catch(function (error) {
        console.log(error);
        setSnStyle("error");
        setMsgSN("Searching error.");
        setOpenSN(true);
        setLoading(false);
        setShowData(false);
      });
  };

  /* const getItemImage = async (rows: any) => {
    setLoading(true);
    setImage1(null);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/getImage",
      headers: {
        "Content-Type": "application/json",
        responseType: "arraybuffer",
      },
      data: JSON.stringify({
        image: rows.Picture1.toString().replaceAll("\\", "/"),
      }),
    };
    axios
      .request(config)
      .then(function (response) {
        const encoded = Buffer.from(response.data).toString("base64");
        setImage1(encoded);

      })
      .catch(function (error) {
        //rejects(error);
      });
    setLoading(false);
  }; */

  const [image1, setImage1]: any = useState(null);
  const [image2, setImage2]: any = useState(null);
  const [image3, setImage3]: any = useState(null);

  const getGroup = () => {
    setLoading(true);
    setGroupData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Groups",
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
        setGroupData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const [SOMsData, setSOMsData] = useState([]);
  const [SOMs, setSOMs] = useState("");
  const handleSOMsChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setSOMs(event.target.value);
    //getSearchGroup(event.target.value);
  };

  const getSOMs = () => {
    setLoading(true);
    setSOMsData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/SOMs",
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
        console.log("SOMs data :: " + JSON.stringify(response.data.data));
        setSOMsData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const [ItStandardData, setItStandardData] = useState([]);
  const [ItStandard, setItStandard] = useState("");
  const handleItStandardChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setItStandard(event.target.value);
    //getSearchGroup(event.target.value);
  };

  const getItStandard = () => {
    setLoading(true);
    setItStandardData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Standards",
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
        console.log(
          "Items Standards data :: " + JSON.stringify(response.data.data)
        );
        setItStandardData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const [ProductCategoriesData, setProductCategoriesData] = useState([]);
  const [ProductCategories, setProductCategories] = useState("");
  const handleProductCategoriesChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setProductCategories(event.target.value);
    //getSearchGroup(event.target.value);
  };

  const getProductCategories = () => {
    setLoading(true);
    setProductCategoriesData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Categories",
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
        console.log(
          "ProductCategories data :: " + JSON.stringify(response.data.data)
        );
        setProductCategoriesData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const [MaterialsData, setMaterialsData] = useState([]);
  const [Materials, setMaterials] = useState("");
  const handleMaterialsChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setMaterials(event.target.value);
    //getSearchGroup(event.target.value);
  };

  const getMaterials = () => {
    setLoading(true);
    setMaterialsData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Materials",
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
        console.log("Materials data :: " + JSON.stringify(response.data.data));
        setMaterialsData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const [FinishedsData, setFinishedsData] = useState([]);
  const [Finisheds, setFinisheds] = useState("");
  const handleFinishedsChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setFinisheds(event.target.value);
    //getSearchGroup(event.target.value);
  };

  const getFinisheds = () => {
    setLoading(true);
    setFinishedsData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Finisheds",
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
        console.log("Finisheds data :: " + JSON.stringify(response.data.data));
        setFinishedsData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const [PatchCoatingsData, setPatchCoatingsData] = useState([]);
  const [PatchCoatings, setPatchCoatings] = useState("");
  const handlePatchCoatingsChange = (event: SelectChangeEvent) => {
    console.log("SelectChangeEvent::", event.target.value);
    setPatchCoatings(event.target.value);
    //getSearchGroup(event.target.value);
  };

  const getPatchCoatings = () => {
    setLoading(true);
    setPatchCoatingsData([]);
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/PatchCoatings",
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
        console.log("Finisheds data :: " + JSON.stringify(response.data.data));
        setPatchCoatingsData(response.data.data);
        setLoading(false);
        /* setIsStep1(true);
        setIsStep3(false);
        setIsStep2(false); */
        //setShowData(true);
        //setQrCode("");
        //item_name = response.data[0].itemName;
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        setShowData(false);
      });
  };

  const getSearchGroup = (code: string) => {
    setLoading(true);
    setSearchGroupData([]);
    console.log("code::", code);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiEndpoint + "/Searchfields",
      headers: {
        ContentType: "application/json; charset=utf-8",
        Accept: "application/json",
        "Content-Type": "application/json",
        //endpoint: getCookie("sScanner_conn"),
      },
      data: { ItemGroupCode: code },
    };
    axios
      .request(config)
      .then(function (response) {
        console.log(
          "SearchGroup data :: " + JSON.stringify(response.data.data)
        );

        for (let i = 0; i < response.data.data.length; i++) {
          response.data.data[i].id = i + 1;
          response.data.data[i].Condition =
            "Please double click for select condition";
        }
        setSearchGroupData(response.data.data);
        setSearchGroup_Data(response.data.data);
        setLoading(false);
        setIsSearchGroup(true);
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
    //setQrStateTxt("Document No.");
    //getDoc();
    getGroup();
    getSOMs();
    getItStandard();
    getProductCategories();
    getMaterials();
    getFinisheds();
    getPatchCoatings();
  }, []);

  const style = {
    position: "absolute" as "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "65vw",
    //Height: "60vh",
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const style3 = {
    position: "absolute" as "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    maxWidth: { xs: "100vw", md: "80vw" },
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 2,
  };

  const [ValueCondition, SetValueCondition] = useState("");
  const [UCondition, SetUCondition] = useState([
    { code: 1, name: "Is Equal" },
    { code: 6, name: "Not Equal" },
    { code: 2, name: "In" },
    { code: 3, name: "Contains" },
    { code: 4, name: "Not Contains" },
    { code: 5, name: "Is NULL" },
    { code: 14, name: "Is Not NULL" },
    { code: 7, name: "Or" },
    { code: 8, name: "And" },
    { code: 9, name: "Between" },
    { code: 10, name: "Less Than" },
    { code: 11, name: "Less Than And Equal" },
    { code: 12, name: "More Than" },
    { code: 13, name: "More Than And Equal" },
  ]);

  const [isSelectedField, setIsSelectedField] = useState(false);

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
      field: "id",
      headerName: "#",
      width: 80,
      align: "center",
    },
    {
      field: "ShowName",
      headerName: "Fields",
      width: 200,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Condition",
      editable: true,
      headerName: "Condition",
      width: 200,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ValueFrom",
      headerName: "Value From",
      width: 150,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ValueTo",
      headerName: "Value To",
      width: 150,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "actions",
      headerName: "Actions",
      align: "center",
      headerAlign: "center",
      width: 200,
      renderCell: (params) => {
        return (
          <>
            <Tooltip title="Edit">
              <Button
                onClick={(e) => onButtonEditClick(e, params.row)}
                color="inherit"
              >
                <EditIcon />
              </Button>
            </Tooltip>
            <Tooltip title="Delete">
              <Button
                onClick={(e) => onButtonClick(e, params.row)}
                color="inherit"
              >
                <DeleteIcon />
              </Button>
            </Tooltip>
          </>
        );
      },
    },
  ];

  const onButtonEditClick = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    row: any
  ) => {
    e.stopPropagation();
    console.log("row :: ", JSON.stringify(row));
    console.log("conditionData2 ::", JSON.stringify(conditionData2));
    console.log("searchGroupData ::", JSON.stringify(searchGroupData));
    setIsEdit(true);
    let _searchField = "";
    console.log("row.ShowName ::", row.ShowName);
    for (let i = 0; i < searchGroupData_.length; i++) {
      console.log(
        "searchGroupData[" + i + "].ShowName ::",
        searchGroupData_[i].ShowName
      );
      if (row.ShowName === searchGroupData_[i].ShowName) {
        _searchField = searchGroupData_[i].FieldName;
      }
    }
    let condition = 0;
    for (let i = 0; i < UCondition.length; i++) {
      if (row.Condition === UCondition[i].name) {
        condition = UCondition[i].code;
      }
    }
    console.log("search field ::", _searchField);
    setRow(row);
    setSearchField_(_searchField);
    setSearchField(row.ShowName);
    SetValueCondition(condition.toString());
    if (
      condition.toString() === "1" ||
      condition.toString() === "2" ||
      condition.toString() === "3" ||
      condition.toString() === "4" ||
      condition.toString() === "6" ||
      condition.toString() === "10" ||
      condition.toString() === "11" ||
      condition.toString() === "12" ||
      condition.toString() === "13"
    ) {
      console.log("set event");
      setIs1(true);
      setIs2(false);
    }
    if (condition.toString() === "5" || condition.toString() === "14") {
      console.log("set event");
      setIs1(false);
      setIs2(false);
    }
    if (
      condition.toString() === "7" ||
      condition.toString() === "8" ||
      condition.toString() === "9"
    ) {
      console.log("set event");
      setIs1(true);
      setIs2(true);
    }
    setValueFrom(row.ValueFrom != "-" ? row.ValueFrom : "");
    setValueTo(row.ValueTo != "-" ? row.ValueTo : "");
    setOpen(true);
    setIsSelectedField(true);
  };

  const onButtonClick = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    row: any
  ) => {
    e.stopPropagation();
    console.log("row :: ", JSON.stringify(row));
    console.log("conditionData2 ::", JSON.stringify(conditionData2));
    SetMyRows2(row);
    setOpenConfirmDel1(true);
    /* let arr = [];
    let arr2 = [];
    let x = 0;
    for (let i = 0; i < conditionData2.length; i++) {
      console.log("i || id::", i + " || " + row.id);
      if (conditionData2[i].id != row.id) {
        x++;
        conditionData[i].id = x;
        conditionData2[i].id = x;
        arr.push(conditionData[i]);
        arr2.push(conditionData2[i]);
      } else {
        console.log("ShowName[" + i + "] :: ", conditionData2[i].ShowName);
        for (let j = 0; j < searchGroupData_.length; j++) {
          console.log(
            "searchGroupData_[" + j + "].ShowName :: ",
            searchGroupData_[j].ShowName
          );
          if (searchGroupData_[j].ShowName === conditionData2[i].ShowName) {
            setSearchGroupData(searchGroupData.concat(searchGroupData_[j]));
          }
        }
      }
    }
    setConditionData(arr);
    setConditionData2(arr2); */
  };

  const [ValueFrom, setValueFrom] = useState("");
  const onValueFromChange = (e: any) => {
    console.log(e.target.value);
    setValueFrom(e.target.value);
  };
  const [ValueTo, setValueTo] = useState("");
  const onValueToChange = (e: any) => {
    console.log(e.target.value);
    setValueTo(e.target.value);
  };

  /* function RenderImage(props: GridRenderCellParams<any, any>) {
    const { hasFocus, value } = props;
    //const IamgeElement = React.useRef<HTMLImageElement>(null);
    console.log('props value ::',value)

    return (
      <>
        {<Image src={apiEndpoint + "/getImage/" +
          value.toString().replaceAll(
            "\\",
            "-"
          )} alt={""} />
        }
      </>
    );
  } */

  const columns2: GridColDef[] = [
    {
      field: "id",
      headerName: "id",
      width: 60,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ItemCode",
      headerName: "Item Code",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ItemName",
      headerName: "Item Name",
      width: 300,
      align: "left",
      headerAlign: "center",
    },
    {
      field: 'Image1',
      headerName: 'Picture1',
      type: "custom",
      width: 200,
      renderCell: (params: any) => {
        //console.log('params :: ',params.row.Picture1);
        return (
          <>
            {
              params.row.Picture1 &&
              <img src={apiEndpoint + "/getImage/" +
                params.row.Picture1.toString().replaceAll(
                  "\\",
                  "-"
                )}
                style={{ width: 150 }} />
            }</>
        )
      },
      valueGetter: (row: any) => row.Picture1,
    },
    {
      field: 'Image2',
      headerName: 'Picture2',
      type: "custom",
      width: 200,
      renderCell: (params: any) => {
        //console.log('params :: ',params.row.Picture2);
        return (
          <>
            {
              params.row.Picture2 &&
              <img src={apiEndpoint + "/getImage/" +
                params.row.Picture2.toString().replaceAll(
                  "\\",
                  "-"
                )}
                style={{ width: 150 }} />
            }</>)
      },
      valueGetter: (row: any) => row.Picture1,
    },
    /* {
      field: 'Image3',
      headerName: 'Picture3',
      type: "custom",
      width: 200,
      renderCell: (params: any) => {
        //console.log('params :: ', params.row.Picture3);
        return (
          <>
            {
              params.row.Picture3 &&
              < img src={apiEndpoint + "/getImage/" +
                params.row.Picture3.toString().replaceAll(
                  "\\",
                  "-"
                )
              }
                style={{ width: 150 }} />
            }</>
        )

      },
      valueGetter: (row: any) => row.Picture1,
    }, */
    {
      field: "FrgnName",
      headerName: "Item Description",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ItmsGrpCod",
      headerName: "Item Group Code",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ItmsGrpNam",
      headerName: "Product Group",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "CodeBars",
      headerName: "BarCode",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    
    {
      field: "OnHand",
      headerName: "Stock Qty.",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "IsCommited",
      headerName: "Is Commited",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "OnOrder",
      headerName: "On Order",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "InvntryUom",
      headerName: "Unit",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Part_No",
      headerName: "SCT Part No.",
      width: 160,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Product_cate",
      headerName: "Product categories",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Mfg_PN",
      headerName: "Mfg P/N",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_OEM_PN",
      headerName: "OEM P/N",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_SysOfMea",
      headerName: "System of Measurement",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Standard",
      headerName: "Standard",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Size",
      headerName: "Size",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Material",
      headerName: "Material",
      width: 160,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Finished",
      headerName: "Finished",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Extra",
      headerName: "Extra",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rel_Stand",
      headerName: "Related Standard",
      width: 200,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Patch_Coa",
      headerName: "Patch/Coating",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Bak_Con",
      headerName: "Baking Condition",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Heat_Tre",
      headerName: "Heat Treatment",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Thread_Size",
      headerName: "Thread Size",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Nom_Size",
      headerName: "Nom. Size",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Thread_Len",
      headerName: "Thread Length",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Thread_Pit",
      headerName: "Thread Pitch",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Threading",
      headerName: "Threading",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Thread_End",
      headerName: "Thread End Point",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Head_Type",
      headerName: "Head Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Drive_Type",
      headerName: "Drive Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Drive_Size",
      headerName: "Drive Size",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Internal_Dia",
      headerName: "Internal Dia.",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Thickness",
      headerName: "Thickness",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Nut_Type",
      headerName: "Washer Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_SEM_Type",
      headerName: "SEM Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Standoff_Body",
      headerName: "Standoff Body Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Standoff_Thre",
      headerName: "Standoff Thread Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Body_Len",
      headerName: "Body Length",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Overall_Len",
      headerName: "Overall Length",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Type",
      headerName: "Rivet Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Head",
      headerName: "Rivet Head Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Grip_Rang",
      headerName: "Grip Range",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Body",
      headerName: "Rivet Body Mat'",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Man",
      headerName: "Rivet Mandrell Mat'",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Nut_Head",
      headerName: "Rivet Nut Head Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Nut_Body",
      headerName: "Rivet Nut Body Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Outside_Dia",
      headerName: "Outside Dia.",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Across_Flat",
      headerName: "Across Flat",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Rivet_Nut_End",
      headerName: "Rivet Nut End Point",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Hole_Dia",
      headerName: "Hole Diameter",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Body_Dia",
      headerName: "Body Diameter",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Panel_Thick",
      headerName: "Panel Thickness",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Metal_Sheet",
      headerName: "Metal Sheet Fastener Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Material_Dia",
      headerName: "Material Diameter",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Weld_Part",
      headerName: "Weld Part Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Metal_Clip",
      headerName: "Metal Clip Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Plastic_Clip",
      headerName: "Plastic Clip Type",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Material_Thick",
      headerName: "Material Thickness",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "U_Thread_Nom",
      headerName: "Thread Nom. Dia.",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    /* {
      field: "Picture1",
      headerName: "Picture1",
      width: 300,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Picture2",
      headerName: "Picture2",
      width: 300,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Picture3",
      headerName: "Picture3",
      width: 300,
      align: "center",
      headerAlign: "center",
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
          minWidth: "50vw",
          maxWidth: "95vw",
          margin: "auto",
          marginTop: 1,
          height: "5vh",
          overflow: "auto",
        }}
        variant="outlined"
      >
        <Button
          variant="contained"
          sx={{ mt: 1.5, mb: 1.5, width: 230, ml: 5 }}
          onClick={toggleDrawer(true)}
          color="success"
        >
          <SearchIcon />
          &nbsp; Search Filter
        </Button>
      </Card>

      <Drawer anchor={'top'} open={openDrawer} onClose={toggleDrawer(false)}
      >
        <Box
          sx={{ width: "auto" }}
          role="presentation"
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "row",
              //justifyContent: "space-between",
              alignItems: "center",
              marginTop: 0,
              //backgroundColor: "lightcyan"
            }}
          >
            <TextField
              label="Item No.(SAP)"
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={ItemsNo}
              onChange={onItemsNoChange}
            />
            <TextField
              label="SCT Part No."
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={PartNo}
              onChange={onPartNoChange}
            />
            <FormControl sx={{ flex: 1, m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-select-small-label">
                System of Measure
              </InputLabel>
              <Select
                labelId="demo-select-small-label"
                //id="demo-select-small"
                value={SOMs}
                label="System of Measure"
                onChange={handleSOMsChange}
                sx={{ flex: 1, margin: 0 }}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {SOMsData.map(({ Code, Name }, index) => (
                  <MenuItem key={index} value={Code}>
                    {Name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: -5,
              //backgroundColor: "lightcyan"
            }}
          >
            <TextField
              label="Description"
              size="small"
              sx={{ flex: 2, margin: 0, m: 1, marginRight: 0 }}
              value={Desc}
              onChange={onDescChange}
            />
            <FormControl
              sx={{ flex: 1, marginLeft: 2, minWidth: 120 }}
              size="small"
            >
              <InputLabel id="demo-select-small-label">Standrad</InputLabel>
              <Select
                labelId="demo-select-small-label"
                //id="demo-select-small"
                value={ItStandard}
                label="Standrad"
                onChange={handleItStandardChange}
                sx={{ flex: 1, margin: 0, marginRight: 1 }}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {ItStandardData.map(({ Code, Name }, index) => (
                  <MenuItem key={index} value={Code}>
                    {Name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "row",
              //justifyContent: "space-between",
              alignItems: "center",
              marginTop: -5,
              //backgroundColor: "lightcyan"
            }}
          >
            {/* <TextField
            label="Product Categories"
            size="small"
            sx={{ flex: 1, margin: 0, m: 1 }}
          /> */}
            <FormControl sx={{ flex: 1, m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-select-small-label">
                Product Categories
              </InputLabel>
              <Select
                labelId="demo-select-small-label"
                //id="demo-select-small"
                value={ProductCategories}
                label="Product Categories"
                onChange={handleProductCategoriesChange}
                sx={{ flex: 1, margin: 0 }}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {ProductCategoriesData.map(({ Code, Name }, index) => (
                  <MenuItem key={index} value={Code}>
                    {Name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Mfg P/N"
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={mfa}
              onChange={onMfaChange}
            />
            <TextField
              label="Related Standard"
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={rStandard}
              onChange={onRstandardChange}
            />
          </CardContent>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "row",
              //justifyContent: "space-between",
              alignItems: "center",
              marginTop: -5,
              //backgroundColor: "lightcyan"
            }}
          >
            {/* <TextField
            label="Product Categories"
            size="small"
            sx={{ flex: 1, margin: 0, m: 1 }}
          /> */}
            <FormControl sx={{ flex: 1, m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-select-small-label">Material</InputLabel>
              <Select
                labelId="demo-select-small-label"
                //id="demo-select-small"
                value={Materials}
                label="Material"
                onChange={handleMaterialsChange}
                sx={{ flex: 1, margin: 0 }}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {MaterialsData.map(({ Code, Name }, index) => (
                  <MenuItem key={index} value={Code}>
                    {Name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="OEM P/N"
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={oem}
              onChange={onOemChange}
            />
            <TextField
              label="Extra"
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={extra}
              onChange={onExtraChange}
            />
          </CardContent>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "row",
              //justifyContent: "space-between",
              alignItems: "center",
              marginTop: -5,
              //backgroundColor: "lightcyan"
            }}
          >
            {/* <TextField
            label="Product Categories"
            size="small"
            sx={{ flex: 1, margin: 0, m: 1 }}
          /> */}
            <FormControl sx={{ flex: 1, m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-select-small-label">Finished</InputLabel>
              <Select
                labelId="demo-select-small-label"
                //id="demo-select-small"
                value={Finisheds}
                label="Finished"
                onChange={handleFinishedsChange}
                sx={{ flex: 1, margin: 0 }}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {FinishedsData.map(({ Code, Name }, index) => (
                  <MenuItem key={index} value={Code}>
                    {Name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Size"
              size="small"
              sx={{ flex: 1, margin: 0, m: 1 }}
              value={iSize}
              onChange={onISizeChange}
            />
            <FormControl sx={{ flex: 1, m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-select-small-label">Patch/Coating</InputLabel>
              <Select
                labelId="demo-select-small-label"
                //id="demo-select-small"
                value={PatchCoatings}
                label="Patch/Coating"
                onChange={handlePatchCoatingsChange}
                sx={{ flex: 1, margin: 0 }}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {PatchCoatingsData.map(({ Code, Name }, index) => (
                  <MenuItem key={index} value={Code}>
                    {Name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginTop: -5,
              //backgroundColor: "lightcyan"
            }}
          >
            <Button
              variant="contained"
              sx={{ mt: 3, mb: 2, width: 230 }}
              onClick={() => {
                getItemsByFilter();
                //toggleDrawer(false);
                setOpenDrawer(false);
              }}
            >
              <SearchIcon />
              &nbsp; Search
            </Button>
            &nbsp;&nbsp;
            <Button
              variant="contained"
              //sx={{ mt: 3, mb: 2 }}
              onClick={() => {
                /* setSOMs("");
                setItStandard("");
                setProductCategories("");
                setMaterials("");
                setFinisheds("");
                setPatchCoatings(""); */
                setOpenConfirmClear1(true);
              }}
              color="error"
              sx={{ width: 230, mt: 1 }}
            >
              <CancelIcon />
              &nbsp; Clear All
            </Button>
          </CardContent>
        </Box>
      </Drawer>
      <Card
        sx={{
          minWidth: "50vw",
          maxWidth: "95vw",
          margin: "auto",
          marginTop: 1,
          height: "85vh",
          overflow: "auto",
        }}
        variant="outlined"
      >

        <CardContent
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginTop: -2,
            //border: "1px solid #EDDFE1",
          }}
        >
          <Box sx={{ width: "98%", typography: "body1", border: "1px solid #EAE6E6", }}>
            <TabContext value={value}>
              <Box sx={{ borderBottom: 1, borderColor: "divider", backgroundColor: "#F3F0F1" }}>
                <TabList
                  onChange={handleChange}
                  aria-label="Additional Condition"
                >
                  <Tab label="Additional Cond." value="1" />
                  <Tab label="Result" value="2" />
                </TabList>
              </Box>
              <TabPanel value="1">
                <Card
                  sx={{
                    minWidth: "50vw",
                    maxWidth: "95vw",
                    margin: "auto",
                    marginTop: -1,
                    height: "77vh",
                    backgroundColor: "#FCFBFB"
                  }}
                  variant="outlined"
                >
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "start",
                      alignItems: "start",
                      marginTop: -1,
                    }}
                  >
                    <FormControl sx={{ m: 1, minWidth: 250 }} size="small">
                      <InputLabel id="demo-select-small-label">
                        Search Group
                      </InputLabel>
                      <Select
                        labelId="demo-select-small-label"
                        //id="demo-select-small"
                        value={searchGroup}
                        label="Search Group"
                        onChange={handleGroupChange}
                        sx={{ flex: 1, margin: 0, width: 250, minWidth: 200 }}
                      >
                        <MenuItem value="">
                          <em>None</em>
                        </MenuItem>
                        {GroupData.map(({ Code, Name }, index) => (
                          <MenuItem key={index} value={Code}>
                            {Name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <Button
                      variant="contained"
                      //sx={{ mt: 3, mb: 2 }}
                      sx={{ width: 230, mt: 1 }}
                      onClick={() => {
                        //handleLogin();
                        setSearchField("");
                        SetValueCondition("");
                        setOpen(true);
                      }}
                      color="success"
                      disabled={!issearchGroup}
                    >
                      <AddCircleIcon />
                      &nbsp; Add Condition
                    </Button>
                    &nbsp;&nbsp;
                    <Button
                      variant="contained"
                      //sx={{ mt: 3, mb: 2 }}
                      onClick={() => {
                        //handleLogin();
                        //handleClose();
                        /* setIsSearchGroup(false);
                        setSearchGroupData([]);
                        setSearchGroup_Data([]);
                        setSearchGroup("");
                        setIs1(false);
                        setIs2(false);
                        setIsSelectedField(false);
                        setSearchField("");
                        SetValueCondition("");
                        setValueFrom("");
                        setValueTo("");
                        setConditionData([]);
                        setConditionData2([]); */

                        if (conditionData.length > 0) {
                          setOpenConfirmClear2(true);
                        }

                      }}
                      color="error"
                      sx={{ width: 230, mt: 1 }}
                      disabled={!issearchGroup}
                    >
                      <CancelIcon />
                      &nbsp; Clear Condition
                    </Button>
                  </CardContent>
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: -3,
                      height: "95%",
                    }}
                  >
                    <DataGrid
                      rows={conditionData2}
                      columns={columns}
                      getRowId={(row) => row.id}
                      hideFooter
                      onRowClick={handleRowClick2}
                      rowHeight={40}
                      slots={{ noRowsOverlay: CustomNoRowsOverlay }}
                      //checkboxSelection
                      //disableRowSelectionOnClick

                      sx={{
                        margin: 0,
                        padding: 1,
                        //marginTop: 0,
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
                  </CardContent>
                </Card>
              </TabPanel>
              <TabPanel value="2">
                <Card
                  sx={{
                    minWidth: "50vw",
                    maxWidth: "95vw",
                    margin: "auto",
                    marginTop: -1,
                    height: "75vh",
                    backgroundColor: "#FCFBFB"
                  }}
                  variant="outlined"
                >
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: 0,
                      height: "100%",
                    }}
                  >
                    <DataGrid
                      rows={ItemsData}
                      columns={columns2}
                      getRowId={(row) => row.id}
                      onRowClick={handleRowClick}
                      rowHeight={150}
                      slots={{
                        toolbar: GridToolbar,
                        noRowsOverlay: CustomNoRowsOverlay,
                      }}
                      hideFooterSelectedRowCount
                      sx={{
                        margin: 0,
                        padding: 1,
                        //marginTop: 0,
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
                        ".MuiTablePagination-displayedRows, .MuiTablePagination-selectLabel":
                        {
                          marginTop: "1em",
                          marginBottom: "1em",
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              </TabPanel>
            </TabContext>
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
                  sx={{
                    mt: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    justifyItems: "center",
                    alignItems: "center",
                  }}
                  component="span"
                >
                  <Grid component="span">
                    <Typography variant="h6" gutterBottom>
                      Create Condition
                    </Typography>
                  </Grid>
                  <Grid
                    component="span"
                    sx={{ mt: 0, flex: 1, margin: 0, padding: 0 }}
                  >
                    {!isEdit && (
                      <FormControl
                        sx={{ flex: 1, m: 1, minWidth: 120 }}
                        size="small"
                      >
                        <InputLabel id="demo-select-small-label">
                          Fields
                        </InputLabel>
                        <Select
                          labelId="demo-select-small-label"
                          //id="demo-select-small"
                          value={searchField}
                          label="Fields"
                          onChange={handleFieldSearchChange}
                          sx={{ flex: 1, margin: 0, width: 300, minWidth: 250 }}
                        >
                          <MenuItem value="">
                            <em>None</em>
                          </MenuItem>
                          {searchGroupData.map(
                            ({ FieldName, ShowName }, index) => (
                              <MenuItem key={index} value={FieldName}>
                                {ShowName}
                              </MenuItem>
                            )
                          )}
                        </Select>
                      </FormControl>
                    )}
                    {isEdit && (
                      <TextField
                        label="Fields"
                        size="small"
                        sx={{ flex: 1, margin: 0, m: 1, width: 300 }}
                        value={searchField}
                        //onChange={onValueFromChange}
                        disabled={true}
                      />
                    )}
                    {isSelectedField && (
                      <FormControl
                        sx={{ flex: 1, m: 1, minWidth: 120 }}
                        size="small"
                      >
                        <InputLabel id="demo-select-small-label">
                          Condition
                        </InputLabel>
                        <Select
                          labelId="demo-select-small-label"
                          //id="demo-select-small"
                          value={ValueCondition}
                          label="Condition"
                          onChange={handleValueConditionChange}
                          sx={{ flex: 1, margin: 0, width: 300, minWidth: 250 }}
                        //disabled={!isSelectedField}
                        >
                          <MenuItem value="">
                            <em>None</em>
                          </MenuItem>
                          {UCondition.map(({ code, name }, index) => (
                            <MenuItem key={index} value={code}>
                              {name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                    {is1 && (
                      <TextField
                        label="Value 1"
                        size="small"
                        sx={{ flex: 1, margin: 0, m: 1, width: 300 }}
                        value={ValueFrom}
                        onChange={onValueFromChange}
                        disabled={!is1}
                      />
                    )}
                    {is2 && (
                      <TextField
                        label="Value 2"
                        size="small"
                        sx={{ flex: 1, margin: 0, m: 1, width: 300 }}
                        value={ValueTo}
                        onChange={onValueToChange}
                        disabled={!is2}
                      />
                    )}
                  </Grid>
                  <Grid xs={12} component="span" sx={{ mt: 2, flex: 1 }}>
                    <Button
                      variant="contained"
                      //sx={{ mt: 3, mb: 2 }}
                      onClick={() => {
                        if (!isEdit) {
                          let x: number = conditionData.length;
                          let showname = "";
                          let name = "";
                          let an = [];
                          for (let i = 0; i < searchGroupData.length; i++) {
                            if (searchGroupData[i].FieldName === searchField) {
                              showname = searchGroupData[i].ShowName;
                            } else {
                              an.push(searchGroupData[i]);
                            }
                          }
                          setSearchGroupData(an);
                          for (let i = 0; i < UCondition.length; i++) {
                            if (UCondition[i].code === Number(ValueCondition)) {
                              name = UCondition[i].name;
                            }
                          }
                          const cond = {
                            id: x + 1,
                            ShowName: searchField,
                            Condition: ValueCondition,
                            ValueFrom: ValueFrom,
                            ValueTo: ValueTo,
                          };
                          const cond2 = {
                            id: x + 1,
                            ShowName: showname,
                            Condition: name,
                            ValueFrom: ValueFrom ? ValueFrom : "-",
                            ValueTo: ValueTo ? ValueTo : "-",
                          };

                          console.log("condition data::", cond);
                          console.log("condition data2::", cond2);

                          setConditionData(conditionData.concat(cond));
                          setConditionData2(conditionData2.concat(cond2));
                        } else {
                          let showname = "";
                          let name = "";
                          for (let i = 0; i < UCondition.length; i++) {
                            if (UCondition[i].code === Number(ValueCondition)) {
                              name = UCondition[i].name;
                            }
                          }
                          const cond = {
                            id: row?.id,
                            ShowName: searchField,
                            Condition: ValueCondition,
                            ValueFrom: ValueFrom,
                            ValueTo: ValueTo,
                          };
                          const cond2 = {
                            id: row?.id,
                            ShowName: showname,
                            Condition: name,
                            ValueFrom: ValueFrom ? ValueFrom : "-",
                            ValueTo: ValueTo ? ValueTo : "-",
                          };

                          console.log("condition data::", cond);
                          console.log("condition data2::", cond2);

                          for (let j = 0; j < conditionData.length; j++) {
                            if (conditionData[j].id === cond.id) {
                              conditionData[j].Condition = ValueCondition;
                              conditionData[j].ValueFrom = ValueFrom;
                              conditionData[j].ValueTo = ValueTo;

                              conditionData2[j].Condition = name;
                              conditionData2[j].ValueFrom = ValueFrom
                                ? ValueFrom
                                : "-";
                              conditionData2[j].ValueTo = ValueTo
                                ? ValueTo
                                : "-";
                            }
                          }

                          //setConditionData(conditionData.concat(cond));
                          //setConditionData2(conditionData2.concat(cond2));
                        }

                        setSearchField("");
                        SetValueCondition("");
                        setValueFrom("");
                        setValueTo("");
                        setIs1(false);
                        setIs2(false);
                        setIsSelectedField(false);
                        setOpen(false);
                        setIsEdit(false);
                      }}
                      sx={{ width: 140 }}
                    >
                      <SendIcon />
                      &nbsp; Save
                    </Button>
                    &nbsp;&nbsp;
                    <Button
                      variant="contained"
                      //sx={{ mt: 3, mb: 2 }}
                      onClick={() => {
                        //handleLogin();
                        handleClose();
                        setIsSelectedField(false);
                        setIs1(false);
                        setIs2(false);
                        setSearchField("");
                        SetValueCondition("");
                        setValueFrom("");
                        setValueTo("");
                      }}
                      color="error"
                      sx={{ width: 140 }}
                    >
                      <CancelIcon />
                      &nbsp; Cancel
                    </Button>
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
              <Box sx={style3}>
                <Typography
                  id="transition-modal-description"
                  sx={{ mt: 2 }}
                  component="span"
                >
                  {myRows && (
                    <Paper
                      variant="outlined"
                      sx={{
                        textAlign: "center",
                        maxHeight: "90vh",
                        maxWidth: "100vw",
                        overflow: "auto",
                      }}
                    >
                      {myRows.Picture1 && (
                        <Box
                          component="img"
                          sx={{ width: 1 }}
                          /* sx={{
                        height: 400,
                        width: 400,
                        maxHeight: { xs: 700, md: 400 },
                        maxWidth: { xs: 700, md: 400 },
                      }} */
                          src={
                            myRows
                              ? apiEndpoint + "/getImage/" +
                              myRows.Picture1?.toString().replaceAll(
                                "\\",
                                "-"
                              )
                              : ""
                          }
                        />
                      )}
                      {myRows.Picture2 && (
                        <Box
                          component="img"
                          sx={{ width: 1 }}
                          /* sx={{
                        height: 400,
                        width: 400,
                        maxHeight: { xs: 700, md: 400 },
                        maxWidth: { xs: 700, md: 400 },
                      }} */
                          src={
                            myRows
                              ? apiEndpoint + "/getImage/" +
                              myRows.Picture2?.toString().replaceAll(
                                "\\",
                                "-"
                              )
                              : ""
                          }
                        />
                      )}
                      {myRows.Picture3 && (
                        <Box
                          component="img"
                          sx={{ width: 1 }}
                          /* sx={{
                        height: 400,
                        width: 400,
                        maxHeight: { xs: 700, md: 400 },
                        maxWidth: { xs: 700, md: 400 },
                      }} */
                          src={
                            myRows
                              ? apiEndpoint + "/getImage/" +
                              myRows.Picture3?.toString().replaceAll(
                                "\\",
                                "-"
                              )
                              : ""
                          }
                        />
                      )}
                    </Paper>
                  )}
                  {!myRows.Picture1 && !myRows.Picture2 && !myRows.Picture3 && (
                    <Typography
                      id="transition-modal-description"
                      sx={{ padding: 0, margin: 0 }}
                      component="span"
                    >
                      ไม่มีรูปภาพ
                    </Typography>
                  )}
                </Typography>
                <Typography
                  id="transition-modal-description"
                  sx={{
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "row",
                    textAlign: "center",
                    justifyContent: "center",
                  }}
                  component="span"
                >
                  <Button
                    variant="contained"
                    //sx={{ mt: 3, mb: 2 }}
                    onClick={() => {
                      setOpen2(false);
                    }}
                    color="error"
                    sx={{ width: 140, mt: 2 }}
                  >
                    <CancelIcon />
                    &nbsp; Close
                  </Button>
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
      {/* <Modal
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
      </Modal> */}
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openConfirmClear1}
        onClose={handleCloseConfirmClear1}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openConfirmClear1}>
          <Box sx={style3}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Clear All Condition Confirm
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Do you want to clear all condition?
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
                  setSOMs("");
                  setItStandard("");
                  setProductCategories("");
                  setMaterials("");
                  setFinisheds("");
                  setPatchCoatings("");
                  handleCloseConfirmClear1();
                  setItemsNo("");
                  setPartNo("");
                  setDesc("");
                  setMfa("");
                  setItStandard("");
                  setOem("");
                  setExtra("");
                  setiSize("");

                  setIsSearchGroup(false);
                  setSearchGroupData([]);
                  setSearchGroup_Data([]);
                  setSearchGroup("");
                  setIs1(false);
                  setIs2(false);
                  setIsSelectedField(false);
                  setSearchField("");
                  SetValueCondition("");
                  setValueFrom("");
                  setValueTo("");
                  setConditionData([]);
                  setConditionData2([]);
                  setIsEdit(false);
                  setItemsData([]);

                  setValue("1");
                  //toggleDrawer(false);
                  setOpenDrawer(false);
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
                  handleCloseConfirmClear1();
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
        open={openConfirmClear2}
        onClose={handleCloseConfirmClear2}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openConfirmClear2}>
          <Box sx={style3}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Clear All Group Condition Confirm
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Do you want to clear all group condition?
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
                  setIsSearchGroup(false);
                  setSearchGroupData([]);
                  setSearchGroup_Data([]);
                  setSearchGroup("");
                  setIs1(false);
                  setIs2(false);
                  setIsSelectedField(false);
                  setSearchField("");
                  SetValueCondition("");
                  setValueFrom("");
                  setValueTo("");
                  setConditionData([]);
                  setConditionData2([]);
                  setIsEdit(false);
                  setItemsData([]);

                  handleCloseConfirmClear2();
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
                  handleCloseConfirmClear2();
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
        open={openConfirmDel1}
        onClose={handleCloseConfirmDel1}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={openConfirmDel1}>
          <Box sx={style3}>
            <Typography id="transition-modal-title" variant="h6" component="h1">
              Delete Condition Confirm
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Do you want to Delete this condition?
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
                  let arr = [];
                  let arr2 = [];
                  let x = 0;
                  for (let i = 0; i < conditionData2.length; i++) {
                    console.log("i || id::", i + " || " + myRows2.id);
                    if (conditionData2[i].id != myRows2.id) {
                      x++;
                      conditionData[i].id = x;
                      conditionData2[i].id = x;
                      arr.push(conditionData[i]);
                      arr2.push(conditionData2[i]);
                    } else {
                      console.log(
                        "ShowName[" + i + "] :: ",
                        conditionData2[i].ShowName
                      );
                      for (let j = 0; j < searchGroupData_.length; j++) {
                        console.log(
                          "searchGroupData_[" + j + "].ShowName :: ",
                          searchGroupData_[j].ShowName
                        );
                        if (
                          searchGroupData_[j].ShowName ===
                          conditionData2[i].ShowName
                        ) {
                          setSearchGroupData(
                            searchGroupData.concat(searchGroupData_[j])
                          );
                        }
                      }
                    }
                  }
                  setConditionData(arr);
                  setConditionData2(arr2);
                  handleCloseConfirmDel1();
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
                  handleCloseConfirmDel1();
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
      {/*  <Modal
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
                  //delItems(docNum, docItCode, docItBatchNo, docItLocation);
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
      </Modal> */}
      {/*    <Modal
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
                  //postStockCountConfirm(docNum, qrcode, qrcode_location);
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
      </Modal> */}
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
