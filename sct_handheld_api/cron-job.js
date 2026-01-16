const config = require("./config");
const { JOB_SCHEDULE } = config;
const cron = require("node-cron");
const { conn } = require("./db");
const axios = require("axios");
const https = require("https");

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

cron.schedule(JOB_SCHEDULE, () => {
  console.log("Run task every midnight.");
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

        /* res.status(200).send({
          success: true,
          message: "updated successfully.",
          data: res_promise,
        }); */
        console.log(res_promise);
      } else {
        /* res.status(200).send({
          success: true,
          message: "updated successfully.(no row query)",
          data: [],
        }); */
        console.log(null);
      }
    })
    .catch((error) => {
      console.log(error);
      //res.status(204).send({ success: false, message: error });
    });
});
