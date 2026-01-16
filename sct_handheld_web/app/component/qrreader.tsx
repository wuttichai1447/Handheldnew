import { Html5Qrcode } from "html5-qrcode";
import React from "react";
import { useEffect } from "react";
import { blue, red, grey, orange, indigo } from "@mui/material/colors";
import Button, { ButtonProps } from "@mui/material/Button";
import PlayCircleFilledWhiteIcon from "@mui/icons-material/PlayCircleFilledWhite";
import StopCircleIcon from "@mui/icons-material/StopCircle";
import CancelIcon from "@mui/icons-material/Cancel";

const qrConfig = { fps: 10, qrbox: { width: 220, height: 220 } };

let html5QrCode: Html5Qrcode;
let superProps: any;

export const handleStop = () => {
  try {
    html5QrCode
      .stop()
      .then((res) => {
        html5QrCode.clear();
      })
      .catch((err) => {
        console.log(err.message);
      });
    console.log("get state handle stop :: ", html5QrCode?.getState());
  } catch (err) {
    console.log(err);
  }
};

export const handleClickAdvanced = (props: any) => {
  //if (!html5QrCode?.getState()) {
  //    html5QrCode = new Html5Qrcode("reader");

  console.log("get state befor:: ", html5QrCode?.getState());
  if (html5QrCode?.getState() == 2) {
    html5QrCode = new Html5Qrcode("reader");
  }
  html5QrCode.start(
    { facingMode: "environment" },
    qrConfig,
    props.qrCodeSuccessCallback,
    props.qrCodeErrorCallback
  );
  console.log("get state after:: ", html5QrCode?.getState());
  //}
};

export const handleClickAdvanced2 = () => {
  //if (!html5QrCode?.getState()) {
  //    html5QrCode = new Html5Qrcode("reader");

  console.log("get state befor:: ", html5QrCode?.getState());
  if (html5QrCode?.getState() == 2) {
    html5QrCode = new Html5Qrcode("reader");
  }
  if (superProps) {
    html5QrCode.start(
      { facingMode: "environment" },
      qrConfig,
      superProps.qrCodeSuccessCallback,
      superProps.qrCodeErrorCallback
    );
    console.log("get state after:: ", html5QrCode?.getState());
  }

  //}
};

const Scanner = (props: any) => {
  const [open, setOpen] = React.useState(false);
  //const [myprops, setMyProps] = React.useState<any>(null);
  useEffect(() => {
    console.log("html5QrCode:: ", html5QrCode);
    console.log("get state befor:: ", html5QrCode?.getState());
    //setMyProps(props);
    superProps = props;
    console.log("in progress 0");
    if (!html5QrCode?.getState()) {
      console.log("in progress 1");
      html5QrCode = new Html5Qrcode("reader");

      html5QrCode.start(
        { facingMode: "environment" },
        qrConfig,
        props.qrCodeSuccessCallback,
        props.qrCodeErrorCallback
      );

      setOpen(true);

      console.log("get state after 1:: ", html5QrCode?.getState());
    }
  }, [html5QrCode]);

  return (
    <div style={{ position: "relative" }}>
      <div id="reader" style={{ width: "100%" }} />
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Button
          variant="contained"
          sx={{ mt: 3, mb: 2 }}
          onClick={() => handleClickAdvanced(props)}
          size="small"
          style={{ minWidth: 100 }}
        >
          <PlayCircleFilledWhiteIcon /> Start
        </Button>
        &nbsp;
        <Button
          variant="contained"
          sx={{ mt: 3, mb: 2, backgroundColor: "red" }}
          onClick={() => handleStop()}
          size="small"
          style={{ minWidth: 100 }}
        >
          <StopCircleIcon /> Stop
        </Button>
        &nbsp;
        <Button
          variant="contained"
          sx={{ mt: 3, mb: 2, backgroundColor: "grey" }}
          onClick={() => props.handleClose()}
          size="small"
          style={{ minWidth: 100 }}
        >
          <CancelIcon /> Close
        </Button>
      </div>
    </div>
  );
};

export default Scanner;
