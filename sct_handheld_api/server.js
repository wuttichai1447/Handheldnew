const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const axios = require("axios");
const https = require("https");
const cors = require("cors");
const { conn } = require("./db");
const { resolve } = require("path");
const { rejects } = require("assert");
require("dotenv").config();

require("./cron-job.js");

let endPoint = process.env.NEXT_URL_ENDPOINT;

app.use(cors());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const port = process.env.NEXT_PORT || 3400;

app.route("").get((req, res) => {
  res.send("Hello from Node.js RESTful API");
});

app.post("/login", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url:
      process.env.NEXT_URL_ENDPOINT +
      "/Login?UserCode=" +
      req.body.userCode +
      "&Password=" +
      req.body.passWord,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/logout", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url:
      process.env.NEXT_URL_ENDPOINT + "/Logout?UserCode=" + req.body.userCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/items/groups", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/Groups");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/Groups",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

async function getItemsPromise(datas) {
  console.log("datas ::", JSON.stringify(datas));
  const queuePromise = await datas.map((data, index) => {
    //console.log('data::',JSON.stringify(data))
    return new Promise((resolve, rejects) => {
      const {
        ItemCode,
        ItemName,
        FrgnName,
        ItmsGrpCod,
        ItmsGrpNam,
        CodeBars,
        OnHand,
        IsCommited,
        OnOrder,
        InvntryUom,
        U_Part_No,
        U_Product_cate,
        U_Mfg_PN,
        U_OEM_PN,
        U_SysOfMea,
        U_Standard,
        U_Size,
        U_Material,
        U_Finished,
        U_Extra,
        U_Rel_Stand,
        U_Patch_Coa,
        U_Bak_Con,
        U_Heat_Tre,
        U_Thread_Size,
        U_Nom_Size,
        U_Thread_Len,
        U_Thread_Pit,
        U_Threading,
        U_Thread_End,
        U_Head_Type,
        U_Drive_Type,
        U_Drive_Size,
        U_Internal_Dia,
        U_Thickness,
        U_Nut_Type,
        U_Washer_Type,
        U_SEM_Type,
        U_Standoff_Body,
        U_Standoff_Thre,
        U_Body_Len,
        U_Overall_Len,
        U_Rivet_Type,
        U_Rivet_Head,
        U_Grip_Rang,
        U_Rivet_Body,
        U_Rivet_Man,
        U_Rivet_Nut_Head,
        U_Rivet_Nut_Body,
        U_Outside_Dia,
        U_Across_Flat,
        U_Rivet_Nut_End,
        U_Hole_Dia,
        U_Body_Dia,
        U_Panel_Thick,
        U_Metal_Sheet,
        U_Material_Dia,
        U_Weld_Part,
        U_Metal_Clip,
        U_Plastic_Clip,
        U_Material_Thick,
        U_Thread_Nom,
        Picture1,
        Picture2,
        Picture3,
      } = data;
      const query =
        "select id from item_details where ItemCode=? and ItemName=? and ItmsGrpCod=? and ItmsGrpNam=?";
      conn.query(
        query,
        [ItemCode, ItemName, ItmsGrpCod, ItmsGrpNam],
        (err, result) => {
          if (err) {
            console.log("error::", err.message);
            rejects(err.message);
          }
          console.log("result::", JSON.stringify(result));
          let do_query = "";
          if (result) {
            if (result.length === 0) {
              // insert
              do_query =
                "insert into item_details (FrgnName,CodeBars,OnHand,IsCommited,OnOrder,InvntryUom," +
                "U_Part_No,U_Product_cate,U_Mfg_PN,U_OEM_PN,U_SysOfMea,U_Standard,U_Size,U_Material,U_Finished,U_Extra,U_Rel_Stand,U_Patch_Coa,U_Bak_Con," + //19
                "U_Heat_Tre,U_Thread_Size,U_Nom_Size,U_Thread_Len,U_Thread_Pit,U_Threading,U_Thread_End,U_Head_Type,U_Drive_Type,U_Drive_Size,U_Internal_Dia," + //30
                "U_Thickness,U_Nut_Type,U_Washer_Type,U_SEM_Type,U_Standoff_Body,U_Standoff_Thre,U_Body_Len,U_Overall_Len,U_Rivet_Type,U_Rivet_Head,U_Grip_Rang," + //41
                "U_Rivet_Body,U_Rivet_Man,U_Rivet_Nut_Head,U_Rivet_Nut_Body,U_Outside_Dia,U_Across_Flat,U_Rivet_Nut_End,U_Hole_Dia,U_Body_Dia,U_Panel_Thick," + //51
                "U_Metal_Sheet,U_Material_Dia,U_Weld_Part,U_Metal_Clip,U_Plastic_Clip,U_Material_Thick,U_Thread_Nom,Picture1,Picture2,Picture3,ItemCode,ItemName,ItmsGrpCod,ItmsGrpNam) values " +
                "(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";
              /* "('" +
                FrgnName +
                "','" +
                CodeBars +
                "','" +
                OnHand +
                "','" +
                IsCommited +
                "','" +
                OnOrder +
                "','" +
                InvntryUom +
                "','" +
                U_Part_No +
                "','" +
                U_Product_cate +
                "','" +
                U_Mfg_PN +
                "','" +
                U_OEM_PN + //10
                "','" +
                U_SysOfMea +
                "','" +
                U_Standard +
                "','" +
                U_Size +
                "','" +
                U_Material +
                "','" +
                U_Finished +
                "','" +
                U_Extra +
                "','" +
                U_Rel_Stand +
                "','" +
                U_Patch_Coa +
                "','" +
                U_Bak_Con +
                "','" +
                U_Heat_Tre + //20
                "','" +
                U_Thread_Size +
                "','" +
                U_Nom_Size +
                "','" +
                U_Thread_Len +
                "','" +
                U_Thread_Pit +
                "','" +
                U_Threading +
                "','" +
                U_Thread_End +
                "','" +
                U_Head_Type +
                "','" +
                U_Drive_Type +
                "','" +
                U_Drive_Size +
                "','" +
                U_Internal_Dia + //30
                "','" +
                U_Thickness +
                "','" +
                U_Nut_Type +
                "','" +
                U_Washer_Type +
                "','" +
                U_SEM_Type +
                "','" +
                U_Standoff_Body +
                "','" +
                U_Standoff_Thre +
                "','" +
                U_Body_Len +
                "','" +
                U_Overall_Len +
                "','" +
                U_Rivet_Type +
                "','" +
                U_Rivet_Head + //40
                "','" +
                U_Grip_Rang +
                "','" +
                U_Rivet_Body +
                "','" +
                U_Rivet_Man +
                "','" +
                U_Rivet_Nut_Head +
                "','" +
                U_Rivet_Nut_Body +
                "','" +
                U_Outside_Dia +
                "','" +
                U_Across_Flat +
                "','" +
                U_Rivet_Nut_End +
                "','" +
                U_Hole_Dia +
                "','" +
                U_Body_Dia + //50
                "','" +
                U_Panel_Thick +
                "','" +
                U_Metal_Sheet +
                "','" +
                U_Material_Dia +
                "','" +
                U_Weld_Part +
                "','" +
                U_Metal_Clip +
                "','" +
                U_Plastic_Clip +
                "','" +
                U_Material_Thick +
                "','" +
                U_Thread_Nom +
                "','" +
                Picture1 +
                "','" +
                Picture2 + // 60
                "','" +
                Picture3 +
                "','" +
                ItemCode +
                "','" +
                ItemName +
                "','" +
                ItmsGrpCod +
                "','" +
                ItmsGrpNam + //65
                "')"; */
            } else {
              // update
              do_query =
                "update item_details set FrgnName=?,CodeBars=?,OnHand=?,IsCommited=?,OnOrder=?,InvntryUom=?," +
                "U_Part_No=?,U_Product_cate=?,U_Mfg_PN=?,U_OEM_PN=?,U_SysOfMea=?,U_Standard=?,U_Size=?,U_Material=?,U_Finished=?,U_Extra=?,U_Rel_Stand=?,U_Patch_Coa=?,U_Bak_Con=?," +
                "U_Heat_Tre=?,U_Thread_Size=?,U_Nom_Size=?,U_Thread_Len=?,U_Thread_Pit=?,U_Threading=?,U_Thread_End=?,U_Head_Type=?,U_Drive_Type=?,U_Drive_Size=?,U_Internal_Dia=?," +
                "U_Thickness=?,U_Nut_Type=?,U_Washer_Type=?,U_SEM_Type=?,U_Standoff_Body=?,U_Standoff_Thre=?,U_Body_Len=?,U_Overall_Len=?,U_Rivet_Type=?,U_Rivet_Head=?,U_Grip_Rang=?," +
                "U_Rivet_Body=?,U_Rivet_Man=?,U_Rivet_Nut_Head=?,U_Rivet_Nut_Body=?,U_Outside_Dia=?,U_Across_Flat=?,U_Rivet_Nut_End=?,U_Hole_Dia=?,U_Body_Dia=?,U_Panel_Thick=?," +
                "U_Metal_Sheet=?,U_Material_Dia=?,U_Weld_Part=?,U_Metal_Clip=?,U_Plastic_Clip=?,U_Material_Thick=?,U_Thread_Nom=?,Picture1=?,Picture2=?,Picture3=?" +
                " where ItemCode=? and ItemName=? and ItmsGrpCod=? and ItmsGrpNam=?";

              //do_query = "";
            }
            console.log("do_query :: ", do_query);
            if (do_query != "") {
              conn.query(
                do_query,
                [
                  FrgnName,
                  CodeBars,
                  OnHand,
                  IsCommited,
                  OnOrder,
                  InvntryUom,
                  U_Part_No,
                  U_Product_cate,
                  U_Mfg_PN,
                  U_OEM_PN,
                  U_SysOfMea,
                  U_Standard,
                  U_Size,
                  U_Material,
                  U_Finished,
                  U_Extra,
                  U_Rel_Stand,
                  U_Patch_Coa,
                  U_Bak_Con,
                  U_Heat_Tre,
                  U_Thread_Size,
                  U_Nom_Size,
                  U_Thread_Len,
                  U_Thread_Pit,
                  U_Threading,
                  U_Thread_End,
                  U_Head_Type,
                  U_Drive_Type,
                  U_Drive_Size,
                  U_Internal_Dia,
                  U_Thickness,
                  U_Nut_Type,
                  U_Washer_Type,
                  U_SEM_Type,
                  U_Standoff_Body,
                  U_Standoff_Thre,
                  U_Body_Len,
                  U_Overall_Len,
                  U_Rivet_Type,
                  U_Rivet_Head,
                  U_Grip_Rang,
                  U_Rivet_Body,
                  U_Rivet_Man,
                  U_Rivet_Nut_Head,
                  U_Rivet_Nut_Body,
                  U_Outside_Dia,
                  U_Across_Flat,
                  U_Rivet_Nut_End,
                  U_Hole_Dia,
                  U_Body_Dia,
                  U_Panel_Thick,
                  U_Metal_Sheet,
                  U_Material_Dia,
                  U_Weld_Part,
                  U_Metal_Clip,
                  U_Plastic_Clip,
                  U_Material_Thick,
                  U_Thread_Nom,
                  Picture1,
                  Picture2,
                  Picture3,
                  ItemCode,
                  ItemName,
                  ItmsGrpCod,
                  ItmsGrpNam,
                ],
                (err2, result2) => {
                  if (err) {
                    console.log("do query error reject::", err2.message);
                    //return rejects(err2.message);
                  }
                  console.log("do query resolve::", JSON.stringify(result2));
                  resolve(result2);
                }
              );
            }
          } else {
            console.log("do query resolve::", null);
            rejects(null);
          }
        }
      );
    });
  });

  return Promise.all(queuePromise);
}

async function CreateConditions(Conditions) {
  let InConditions = "";
  for (let i = 0; i < Conditions.length; i++) {
    if (InConditions === "") {
      InConditions = "(" + Conditions[i] + ")";
    } else {
      InConditions = InConditions + " and (" + Conditions[i] + ")";
    }
  }
  return InConditions;
}

app.get("/items", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then(async (response) => {
      //console.log(JSON.stringify(response.data));
      if (response.data && response.data.length > 0) {
        const { data } = response;
        //console.log(JSON.stringify(data));
        const res_promise = await getItemsPromise(data);

        res.status(200).send({
          success: true,
          message: "updated successfully.",
          data: res_promise,
        });
      } else {
        res.status(200).send({
          success: true,
          message: "updated successfully.(no row query)",
          data: [],
        });
      }
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/items/SearchByFilter", async (req, res) => {
  const Conditions = req.body.Conditions;
  const cond = await CreateConditions(Conditions);
  console.log("conditions ::", cond);
  let query = "select * from item_details"; // where " + cond;
  if (cond && cond != "") {
    query = query + " where " + cond;
  }
  console.log("query ::", query);
  conn.query(query, [], (err, result) => {
    if (err) {
      console.log("error::", err.message);
      //rejects(err.message);
      return res.status(204).send({ success: false, message: err.message });
    }
    console.log("result::", JSON.stringify(result));
    res.status(200).send({ success: true, message: "", data: result });
  });
});

app.post("/items/getImage", async (req, res) => {
  console.log("data image :: ", req.body.image);
  if (req.body.image && req.body.image != "") {
    var fs = require("fs");
    //fs.readFile('//192.168.1.53/b1_shf/SCT_Shf/Picture/P11000001.bmp', function(err, data) {

    fs.readFile(req.body.image, function (err, data) {
      if (err) {
        //throw err;
        return res.status(204).send({ success: false });
      }
      //console.log('image ::',data);
      res.writeHead(200, { "Content-Type": "image/jpeg" });
      res.end(data);
    });
  } else {
    //res.writeHead(200, { "Content-Type": "image/jpeg" });
    //res.end(null);
    res.status(204).send({ success: false });
  }
});

app.get("/items/getImage", async (req, res) => {
  var fs = require("fs");
  fs.readFile(
    "//192.168.1.53/b1_shf/SCT_Shf/Picture/P11000001.bmp",
    function (err, data) {
      if (err) {
        return res.status(204).send({ success: false });
      }
      res.writeHead(200, { "Content-Type": "image/jpeg" });
      res.end(data);
    }
  );
});

app.get("/items/getImage/:fn", async (req, res) => {
  var fs = require("fs");
  fs.readFile(req.params.fn.replaceAll("-", "/"), function (err, data) {
    if (err) {
      return res.status(204).send({ success: false });
    }
    res.writeHead(200, { "Content-Type": "image/jpeg" });
    res.end(data);
  });
});

app.get("/items/Categories", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/Categories");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/Categories",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/items/Standards", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/Standards");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/Standards",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/items/Materials", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/Materials");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/Materials",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/items/PatchCoatings", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/PatchCoatings");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/PatchCoatings",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/items/Finisheds", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/Finisheds");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/Finisheds",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/items/SOMs", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url::", process.env.NEXT_URL_ENDPOINT + "/Items/SOMs");
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/SOMs",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Items/Stock", (req, res) => {
  const ItemCode = req.body.ItemCode;
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  //console.log("url :: ", process.env.NEXT_URL_ENDPOINT + "/Items/Stock?ItemCode=" + req.body.ItemCode);
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: process.env.NEXT_URL_ENDPOINT + "/Items/Stock?ItemCode=" + ItemCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Items/StockBatch", (req, res) => {
  const ItemCode = req.body.ItemCode;
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  //console.log("url :: ", process.env.NEXT_URL_ENDPOINT + "/Items/Stock?ItemCode=" + req.body.ItemCode);
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      process.env.NEXT_URL_ENDPOINT + "/Items/StockBatch?ItemCode=" + ItemCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Items/Searchfields", (req, res) => {
  const ItemGroupCode = req.body.ItemGroupCode;
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  //console.log("url :: ", process.env.NEXT_URL_ENDPOINT + "/Items/Stock?ItemCode=" + req.body.ItemCode);
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      process.env.NEXT_URL_ENDPOINT +
      "/Items/Searchfields?ItemGroupCode=" +
      ItemGroupCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/StockTransfer/Bin", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockTransfer/Locations",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/StockTransfer/Bin2", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockTransfer/Locations?loc=",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/StockTransfer/StockOnHand", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url :: ", endPoint + "/StockTransfer?QrCode=" + req.body.Code);
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockTransfer?QrCode=" + req.body.Code,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.delete("/StockTransfer", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url :: ", endPoint + "/StockTransfer?QrCode=" + req.body.Code);
  let config = {
    method: "delete",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/StockTransfer?itemCode=" +
      data.itemCode +
      "&lotNo=" +
      data.LotNo +
      "&user=" +
      data.user,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/StockTransfer", (req, res) => {
  let data = req.body;

  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log("url stockTransfer:: ", endPoint + "/StockTransfer");
  console.log("data StockTransfer :: ", data);
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/StockTransfer",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.put("/StockTransfer", (req, res) => {
  let data = req.body;

  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log(
    "url put stockTransfer:: ",
    endPoint +
      "/StockTransfer?User=" +
      data.userCode +
      "&ToLocation=" +
      data.transferBin
  );
  console.log("stockTransfer transferbin:: ", data.transferBin);
  console.log("data StockTransfer :: ", data);
  let config = {
    method: "put",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/StockTransfer?User=" +
      data.userCode +
      "&ToLocation=" +
      data.transferBin,
    timeout: 20000,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: {},
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/StockOnHand/Check", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  console.log(
    "Check StockOnHand url :: ",
    endPoint + "/StockOnHand/Check?QrCode=" + req.body.usercode
  );
  console.log("body :: ", data);
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockOnHand/Check?QrCode=" + req.body.usercode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Receipt", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/Receipt",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Receipt/FailRemark", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/Receipt/FailRemark",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Delivery", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/Delivery",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/StockCount", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockCount",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/StockCount/Doc/:DocNum", (req, res) => {
  let data = "";
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockCount/Doc?DocNum=" + params.DocNum,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/StockCount/Location/:DocNum", (req, res) => {
  let data = "";
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/StockCount/Location?DocNum=" + params.DocNum,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Receipt/Doc/:DocNum/:UserCode", (req, res) => {
  let data = "";
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Receipt" +
      "/Doc?DocNum=" +
      params.DocNum +
      "&UserCode=" +
      params.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Delivery/Doc/:DocNum/:DocType/:UserCode", (req, res) => {
  let data = "";
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Delivery/Doc?DocNum=" +
      params.DocNum +
      "&DocType=" +
      params.DocType +
      "&UserCode=" +
      params.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Receipt/Line/:DocNum/:ItemCode/:BatchNo", (req, res) => {
  let data = "";
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Receipt" +
      "/Line?DocNum=" +
      params.DocNum +
      "&ItemCode=" +
      params.ItemCode +
      "&BatchNo=" +
      params.BatchNo,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Receipt/Line", (req, res) => {
  let data = "";
  const { DocNum, ItemCode, BatchNo } = req.body;
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Receipt" +
      "/Line?DocNum=" +
      DocNum +
      "&ItemCode=" +
      ItemCode +
      "&BatchNo=" +
      BatchNo,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Delivery/Line/:DocNum/:DocType/:ItemCode/:BatchNo", (req, res) => {
  let data = "";
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Delivery/Line?DocType=" +
      params.DocType +
      "&DocNum=" +
      params.DocNum +
      "&ItemCode=" +
      params.ItemCode +
      "&BatchNo=" +
      params.BatchNo,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Delivery/Line", (req, res) => {
  let data = "";
  const { DocNum, DocType, ItemCode, BatchNo } = req.body;
  const params = req.params;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Delivery/Line?DocType=" +
      DocType +
      "&DocNum=" +
      DocNum +
      "&ItemCode=" +
      ItemCode +
      "&BatchNo=" +
      BatchNo,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Receipt", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/Receipt",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Delivery", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/Delivery",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/StockCount", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/StockCount",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/StockCount/Location", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/StockCount/Location",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/StockCount/NotIN", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/StockCount/NotIN",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.delete("/Receipt", (req, res) => {
  let data = req.body;
  console.log("body :: ", data);
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });

  let config = {
    method: "delete",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Receipt/Line?DocNum=" +
      data.DocNum +
      "&ItemCode=" +
      data.ItemCode +
      "&BatchNo=" +
      data.BatchNo +
      "&UserCode=" +
      data.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.delete("/Delivery", (req, res) => {
  let data = req.body;
  console.log("body del delivery :: ", data);
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });

  let config = {
    method: "delete",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Delivery/Line?DocNum=" +
      data.DocNum +
      "&DocType=" +
      data.DocType +
      "&ItemCode=" +
      data.ItemCode +
      "&BatchNo=" +
      data.BatchNo +
      "&UserCode=" +
      data.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.delete("/StockCount", (req, res) => {
  let data = req.body;
  console.log("body :: ", data);
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });

  let config = {
    method: "delete",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/StockCount?DocNum=" +
      data.DocNum +
      "&ItemCode=" +
      data.ItemCode +
      "&BatchNo=" +
      data.BatchNo +
      "&UserCode=" +
      data.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log("delete stockcount::", JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error, data: null });
    });
});

app.put("/Receipt", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "put",
    maxBodyLength: Infinity,
    url: endPoint + "/Receipt",
    timeout: 20000,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.put("/StockCount", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "put",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/StockCount?DocNum=" +
      data.DocNum +
      "&UserCode=" +
      data.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.get("/Order", (req, res) => {
  let data = "";
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/Order",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Order/Detail", (req, res) => {
  let data = "";
  const { DocNum, UserCode } = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/Order/Doc?DocNum=" + DocNum + "&UserCode=" + UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Order/Line", (req, res) => {
  let data = "";
  const { DocNum, ItemCode } = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: endPoint + "/Order/Line?DocNum=" + DocNum + "&ItemCode=" + ItemCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Order", (req, res) => {
  let data = req.body;
  //const { DocNum, UserCode, } = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/Order",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.post("/Order/Location", (req, res) => {
  let data = req.body;
  //const { DocNum, UserCode, } = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: endPoint + "/Order/Location",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.delete("/Order/Line", (req, res) => {
  let data = req.body;
  console.log("body :: ", data);
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });

  let config = {
    method: "delete",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Order/Line",
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log("delete stockcount::", JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error, data: null });
    });
});

app.put("/Order", (req, res) => {
  let data = req.body;
  const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });
  let config = {
    method: "put",
    maxBodyLength: Infinity,
    url:
      endPoint +
      "/Order?DocNum=" +
      data.DocNum +
      "&UserCode=" +
      data.UserCode,
    headers: {
      ContentType: "application/json; charset=utf-8",
      Accept: "application/json",
    },
    data: data,
    httpsAgent: httpsAgent,
  };
  //res.status(200).send({success:true,data:data})
  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.status(200).send({ success: true, message: "", data: response.data });
    })
    .catch((error) => {
      console.log(error);
      res.status(204).send({ success: false, message: error });
    });
});

app.listen(port, () => {
  console.log("server is running on port: ", port);
});
