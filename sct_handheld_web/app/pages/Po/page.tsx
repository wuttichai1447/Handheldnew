'use client'; // Add the use client directive at the top

import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import {
    Box, Card, CardContent, Button, Paper, Table, Select, TableBody, TableCell, TableContainer, TableHead, TablePagination, Modal, TableRow, Checkbox, InputLabel, FormControl, MenuItem, OutlinedInput
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Stack from '@mui/material/Stack';
import SearchIcon from '@mui/icons-material/Search';
import SendIcon from '@mui/icons-material/Send';
import Fade from '@mui/material/Fade';
import { DataGrid, GridColDef, GridRowId } from '@mui/x-data-grid';
import { Container, Grid, Typography } from "@mui/material"; // Import necessary components
import { CircularProgress } from '@mui/material';
import DocumentScannerIcon from '@mui/icons-material/DocumentScanner';
import AddShoppingCart from '@mui/icons-material/AddShoppingCart';
import { MouseEventHandler } from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import dayjs, { Dayjs } from 'dayjs';
import { TextField } from '@mui/material';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import DeleteIcon from '@mui/icons-material/Delete';
import DifferenceIcon from '@mui/icons-material/Difference';
import EditIcon from '@mui/icons-material/Edit';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { Snackbar } from '@mui/material';
import Alert from '@mui/material/Alert';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import SpeedDial, { SpeedDialProps } from '@mui/material/SpeedDial';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { setCookie, getCookie, deleteCookie, hasCookie } from "cookies-next";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import axios from "axios";
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { idID } from '@mui/material/locale';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error'; // Import this if you want to use ErrorIcon

interface Props {
    data: FetchedData[];  // ตรวจสอบว่า FetchedData ถูกต้อง
    columns: { field: string; headerName: string; width: number }[];
    onClick: MouseEventHandler<HTMLTableElement>;
}


interface Column {
    id: 'name' | 'code' | 'population' | 'size' | 'density';
    label: string;
    minWidth?: number;
    align?: 'right';
    format?: (value: number) => string;
}

interface RowData {
    poId: string;
    line: string;
    poNo: string;
    poLine: string;
    itemCode: string;
    itemName: string;
    batchNum: string;
    quantity: string;
    unit: string;
    recQauntity: string;
    expireDate: string;
}



interface DisplaySelectedRowDataProps {
    selectedRowData: {
        PONo: string;
        vendorRef2: string;
        // Define other relevant fields and their types
    };
}

interface FetchedData {
    line: string;
    poId: string;
    poNo: string;
    poLine: string;
    itemCode: string;
    itemName: string;
    unit: string;
    quantity: string; // Correct type
    batchNum: string;
    expireDate: string;
    recQuantity: string; // Correct spelling
    id: number;
    poDate: string;
    poEntry: string;
    poQty: string;
    vendorRef2: string;
}




const CustomAlert = styled(Alert)(({ theme, severity }) => ({
    backgroundColor: severity === 'success' ? 'green' : 'red',
    color: 'white', // ปรับสีข้อความตามต้องการ
}));


const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};
const columns: readonly Column[] = [
    { id: 'name', label: 'Name', minWidth: 170 },
    { id: 'code', label: 'ISO\u00a0Code', minWidth: 100 },
    {
        id: 'population',
        label: 'Population',
        minWidth: 170,
        align: 'right',
        format: (value: number) => value.toLocaleString('en-US'),
    },
    {
        id: 'size',
        label: 'Size\u00a0(km\u00b2)',
        minWidth: 170,
        align: 'right',
        format: (value: number) => value.toLocaleString('en-US'),
    },
    {
        id: 'density',
        label: 'Density',
        minWidth: 170,
        align: 'right',
        format: (value: number) => value.toFixed(2),
    },
];

interface VendorData {
    Code: string;
    Name: string;
    TaxId: string;
    poId: string;
}

type Data = {
    id: string;
    name: string;
    code: string;
    population: number;
    size: number;
    density: number;
};

function createData(name: string, code: string, population: number, size: number): Data {
    const density = population / size;
    // Assume id is generated or provided elsewhere
    const id = '1'; // Example: You should set id according to your logic as a string
    return { id, name, code, population, size, density };
}

const initialRows = [
    createData('India', 'IN', 1324171354, 3287263),
    createData('China', 'CN', 1403500365, 9596961),
    createData('Italy', 'IT', 60483973, 301340),
    createData('United States', 'US', 327167434, 9833520),
    createData('Canada', 'CA', 37602103, 9984670),
    createData('Australia', 'AU', 25475400, 7692024),
    createData('Germany', 'DE', 83019200, 357578),
    createData('Ireland', 'IE', 4857000, 70273),
    createData('Mexico', 'MX', 126577691, 1972550),
    createData('Japan', 'JP', 126317000, 377973),
    createData('France', 'FR', 67022000, 640679),
    createData('United Kingdom', 'GB', 67545757, 242495),
    createData('Russia', 'RU', 146793744, 17098246),
    createData('Nigeria', 'NG', 200962417, 923768),
    createData('Brazil', 'BR', 210147125, 8515767),
];
const POData = [
    // Your PO records data here
    {
        "Code": "02APCDH",
        "Name": "Central Drug House (P) Ltd.",
        "TaxId": "0000000000000"
    },
    // ... more records
];

export default function Page({ }: Props) {
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showTable, setShowTable] = useState(false);
    const [name, setName] = React.useState('');
    const [open, setOpen] = React.useState(false);
    const [showNewTextField, setShowNewTextField] = React.useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const handleOpen = () => {
        setOpen(true);
        if (vendorRef2 && receiptDate) {

            // Set open state to true

            // Call handleSearch to load data
            // handleSearch();
        } else {
            // alert('กรุณากรอกข้อมูล Vendor Ref. กับ Receipt Date ก่อนเพิ่มรายการ');
        }

    };
    const handleClose = () => setOpen(false);
    const [vendorCode, setVendorCode] = useState('');
    const [receiptDate, setReceiptDate] = useState<Dayjs | null>(null);
    const [rows, setRows] = useState<Data[]>(initialRows);

    const [showPOModal, setShowPOModal] = useState(false);
    const [vendorData, setVendorData] = useState([]);
    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };
    const [openScanModal, setOpenScanModal] = useState(false);
    const handleOpenScanModal = () => setOpenScanModal(true);
    const handleCloseScanModal = () => setOpenScanModal(false);
    const [showVendorModal, setShowVendorModal] = useState(false);
    const [vendorRef, setVendorRef] = useState('');
    const [vendorRef2, setVendorRef2] = useState('');
    const [tableData, setTableData] = useState<FetchedData[]>([]);
    const [selectionModel, setSelectionModel] = useState<GridRowId[]>([]);
    const [chosenData, setChosenData] = useState<FetchedData[]>([]); // กำหนดประเภทข้อมูลที่ถูกต้อง
    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };


    const [selectedRowId, setSelectedRowId] = useState(null);
    const [actionType, setActionType] = useState<string>('fetchPOData');
    const [selected, setSelected] = React.useState<readonly number[]>([]);
    const [responseData, setResponseData] = useState<any>(null);
    const [user, setUser] = useState("");
    const [loading, setLoading] = useState(false);
    const [j, setJ]: any = useState({});
    const [conn, setConn] = React.useState("");
    const [isStep1, setIsStep1] = useState(false);
    const [isStep2, setIsStep2] = useState(false);
    const [showData, setShowData] = useState(false);
    const [dataRemark, setDataRemark] = useState([]);
    const apiEndpoint = process.env.BASE_URL + "/Receipt";
    const [isStep3, setIsStep3] = useState(false);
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



    // async function selectPOLines() {
    //     const selectedData = getSelectionData(); // Get selected PO line data from your application

    //     if (selectedData.length === 0) {
    //         // Handle no data selected
    //         return;
    //     }

    //     const linesData = selectedData.map((data) => ({
    //         id: data.id || null, // Handle potential null values
    //         line: data.line || null, // Handle potential null values
    //     }));

    //     try {
    //         const response = await fetch('https://161.82.175.149/HandHeld/api/PO/Select', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //                 // Add authorization headers if required by the API (replace with your actual token)
    //                 // 'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    //             },
    //             body: JSON.stringify({
    //                 UserCode: 'Ton', // Replace with your actual user code
    //                 lines: linesData,
    //             }),
    //         });

    //         if (!response.ok) {
    //             throw new Error('Network response was not ok');
    //         }

    //         const responseData = await response.json();

    //         if (responseData.success) {
    //             console.log('Selected PO lines:', responseData.data);
    //             // Process successful response data (e.g., update state, display success message)
    //         } else {
    //             switch (responseData.errorCode) {
    //                 case 'INVALID_DATA':
    //                     console.error('Error: Invalid data sent to API.');
    //                     // Display a user-friendly message about invalid data
    //                     break;
    //                 case 'API_ERROR':
    //                     console.error('Error: API encountered an error.');
    //                     // Handle API-specific error (consider retrying or displaying a generic error message)
    //                     break;
    //                 default:
    //                     console.error('Error from API:', responseData.errorMsg);
    //                 // Display a generic error message with responseData.errorMsg
    //             }
    //         }
    //     } catch (error) {
    //         switch (error.message) {
    //             case 'Network response was not ok':
    //                 console.error('Network error occurred.');
    //                 // Display a message about network connectivity issues
    //                 break;
    //             default:
    //                 console.error('Error fetching data:', error);
    //         }
    //     }
    // }

    const items = ["apple", "banana", "orange"];
    const index = "1"; // ดัชนีที่ไม่ได้ระบุเป็นตัวเลข
    const selectedItem = items[index];
    const indexNumber: number = 1; // ระบุ index เป็นตัวเลข
    const selectedItemFixed = items[indexNumber]; // ไม่มีปัญหาเนื่องจาก indexNumber เป็น number
    const [userCode, setUserCode] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [dialogMessage, setDialogMessage] = useState('');
    const [dialogSeverity, setDialogSeverity] = useState<'success' | 'error' | 'warning'>('success');
    const [dialogTitle, setDialogTitle] = useState(''); // New state for dialog title
    const handleDialogOpen = (message: string, severity: 'success' | 'error') => {
        setDialogMessage(message);
        setDialogSeverity(severity);
        setDialogOpen(true);
    };

    const handleDialogClose = () => {
        setDialogOpen(false);
    };

    // โค๊ดเดิมที่ลองเขียนเมื่อวาน
    async function handleChooseClick() {
        try {
            // Retrieve selected items based on selectionModel indices
            const selectedItems = selectionModel.map((index) => tableData[index as number]);

            console.log("Selected Items:", selectedItems);


            // Check if any data is selected
            if (selectedItems.length === 0) {
                alert('No data selected. Please select data from the table.');
                handleCloseModal();
                return;
            }

            setIsLoading(true);

            // Map selectedItems to match API's expected structure
            const linesData = selectedItems.map((data) => ({
                id: data.poEntry,
                line: data.poLine
            }));

            // Retrieve session data and extract UserCode
            const sessionData = JSON.parse(getCookie('session') || '{}');
            const userCode = sessionData.username;

            console.log('Retrieved UserCode:', userCode);

            if (!userCode) {
                console.error('User code is missing from cookies.');
                setErrorMessage('User code is missing. Please log in.');
                return;
            }

            // Send data to the API
            const response = await fetch('https://161.82.175.149/HandHeld/api/PO/Select', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userCode: userCode,
                    lines: linesData
                })
            });

            // Check response status
            if (!response.ok) {
                throw new Error(`Network response was not ok: ${response.status}`);
            }

            const responseData = await response.json();
            setResponseData(responseData);

            // Handle API response
            if (responseData.success) {
                setChosenData(responseData.Details);
            } else {
                switch (responseData.errorCode) {
                    case 'INVALID_DATA':
                        setApiError('Error: Invalid data sent to API.');
                        break;
                    case 'UNAUTHORIZED':
                        setApiError('Error: User is not authorized to perform this action.');
                        break;
                    default:
                        setApiError(`Error from API: ${responseData.errorMsg}`);
                        break;
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            setApiError('An error occurred while processing data.');
        } finally {
            setIsLoading(false);
            handleCloseModal();
        }
    }




    // async function handleChooseClick() {
    //     try {
    //         // Convert selectionModel values to strings if necessary
    //         const selectedItems = selectionModel
    //             .map((id) => {
    //                 // Ensure `id` is treated as a string
    //                 const idStr = typeof id === 'number' ? id.toString() : id;

    //                 // Find the corresponding data item
    //                 return tableData.find((data) => data.id === idStr);
    //             })
    //             .filter((item): item is FetchedData => item !== undefined); // Filter out `undefined`

    //         console.log("Selected Items:", selectedItems);

    //         // ตรวจสอบว่ามีการเลือกข้อมูลหรือไม่
    //         if (selectedItems.length === 0) {
    //             alert('No data selected. Please select data from the table.');
    //             handleCloseModal();
    //             return;
    //         }

    //         setIsLoading(true);

    //         // สร้าง linesData จาก selectedItems โดยใช้ข้อมูลจริง
    //         const linesData = selectedItems.map((data) => ({
    //             id: data.id,       // ใช้ค่าจริงจาก selectedItems
    //             line: data.line,   // ใช้ค่าจริงจาก selectedItems
    //         }));

    //         console.log("Lines Data:", linesData);  // ตรวจสอบข้อมูลที่ส่งไปยัง API

    //         // ดึงข้อมูลจากคุกกี้ `session` และแยกข้อมูล
    //         const sessionData = JSON.parse(getCookie('session') || '{}');
    //         const userCode = sessionData.username;

    //         console.log('Retrieved UserCode:', userCode);  // ตรวจสอบค่าที่ดึงจากคุกกี้

    //         if (!userCode) {
    //             console.error('User code is missing from cookies.');
    //             setErrorMessage('User code is missing. Please log in.');
    //             return;
    //         }

    //         // ส่งข้อมูลไปยัง API
    //         const response = await fetch('https://161.82.175.149/HandHeld/api/PO/Select', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify({
    //                 UserCode: userCode,
    //                 lines: linesData,
    //             })
    //         });

    //         // ตรวจสอบสถานะการตอบสนอง
    //         if (!response.ok) {
    //             throw new Error(`Network response was not ok: ${response.status}`);
    //         }

    //         const responseData = await response.json();
    //         setResponseData(responseData);

    //         // จัดการข้อมูลตอบสนองจาก API
    //         if (responseData.success) {
    //             setChosenData(responseData.Details);
    //         } else {
    //             switch (responseData.errorCode) {
    //                 case 'INVALID_DATA':
    //                     setApiError('Error: Invalid data sent to API.');
    //                     break;
    //                 case 'UNAUTHORIZED':
    //                     setApiError('Error: User is not authorized to perform this action.');
    //                     break;
    //                 default:
    //                     setApiError(`Error from API: ${responseData.errorMsg}`);
    //                     break;
    //             }
    //         }
    //     } catch (error) {
    //         console.error('Error fetching data:', error);
    //         setApiError('An error occurred while processing data.');
    //     } finally {
    //         setIsLoading(false);
    //         handleCloseModal();
    //     }
    // }







    useEffect(() => {
        const session = getCookie("session");
        if (session) {
            const sessionData = JSON.parse(session);
            if (sessionData?.userCode) {
                setUserCode(sessionData.userCode);
            }
        }
    }, []);



    const displayDetailedInfo = (id: string, PONo: string, vendorRef2: string, rowData: RowData) => {
        // Implement the logic to display detailed information
        console.log(`Displaying detailed info for id: ${id}, PONo: ${PONo}, vendorRef2: ${vendorRef2}`, rowData);
    };

    // const renderChooseButton = () => {
    //     if (selectedRowData) {
    //         return (
    //             <Button
    //                 onClick={() => handleChooseClick(selectedRowData)}
    //                 sx={{ mt: 2, backgroundColor: 'red', color: 'white', '&:hover': { backgroundColor: 'darkgreen' } }}
    //             >
    //                 Choose
    //             </Button>
    //         );
    //     } else {
    //         return (
    //             <Button disabled sx={{ mt: 2, backgroundColor: 'gray', color: 'white' }}>
    //                 Choose
    //             </Button>
    //         );
    //     }
    // };

    const fetchPOData = (PONo: string, vendorRef2: string) => {
        // Implement the logic to fetch PO data
        console.log(`Fetching PO data for PONo: ${PONo}, vendorRef2: ${vendorRef2}`);
    };

    const VendorModal = () => {

    };

    const fetchVendorData = async () => {
        try {
            let url = `https://161.82.175.149/HandHeld/api/PO/Vendor`;

            // Check if vendorRef is defined and add it to the URL as a query parameter
            if (vendorRef) {
                url += `?search=${vendorRef}`;
            }

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setVendorData(data);
            setShowVendorModal(true);
        } catch (error) {
            console.error('Error fetching data:', error);
            setVendorData([]);
        }
    };



    const modalStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
    };




    // interface POItem {
    //     id: number;
    //     poNo: string;
    //     poDate: string;
    //     poEntry: string;
    //     poLine: number; // Ensure this matches the type in your data
    //     itemCode: string;
    //     itemName: string;
    //     poQty: number;
    //     unit: string;
    //     batchNo: string; // Make sure this property exists in your data
    // }

    interface POItem {
        id: number;
        line: string;
        poNo: string;
        poDate: string;
        poEntry: string;
        poLine: string;
        itemCode: string;
        itemName: string;
        poQty: number;
        unit: string;
        poId: string; // Add this property if it should be part of POItem
    }






    const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value);
    };
    const [showModal, setShowModal] = useState(false);


    const deleteUserCode = async (UserCode: string) => {
        try {
            const response = await fetch(`https://161.82.175.149/HandHeld/api/PO/Select_UserCode`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ UserCode }), // Use 'UserCode' as the key
            });

            if (!response.ok) {
                throw new Error('Failed to delete user code');
            }

            console.log('User code deleted successfully');
        } catch (error) {
            console.error('Error deleting user code:', error);
        }
    };



    const handleRemoveRow = async () => {
        // console.log('Remove button clicked!');
        if (name) {
            const index = initialRows.findIndex((row) => row.name === name);
            if (index !== -1) {
                const updatedRows = [...initialRows];
                updatedRows.splice(index, 1);
                setRows(updatedRows);
                setName('');

                // Call API to delete user code
                try {
                    await deleteUserCode(name.toString()); // แปลงเป็น string ก่อนส่ง
                    console.log('User code removed from API');
                } catch (error) {
                    console.error('Failed to remove user code from API:', error);
                    // Optionally handle error state
                }
            }
        }
    };



    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };


    const handleSearchClick = () => {
        fetchVendorData();
    };

    const handleDeleteIconClick = async () => {
        // Retrieve session data
        const sessionData = JSON.parse(getCookie('session') || '{}');
        const userCode = sessionData.username;

        console.log('User Code:', userCode);
        if (!userCode) {
            console.error('User code is missing from cookies.');
            setSnackbarMessage('Error: User code not found.');
            setSnackbarSeverity('error'); // Red color for error
            setSnackbarOpen(true);
            return;
        }

        // Call API to delete data
        try {
            const response = await deleteData(userCode);

            if (response.success) {
                // Clear data from state
                setTableData([]);
                setChosenData([]); // Clear the table

                // Set Snackbar message
                setSnackbarMessage('All data deleted successfully!');
                setSnackbarSeverity('error'); // Red color for error
            } else {
                // Set Snackbar message on failure
                setSnackbarMessage(response.errorMsg || 'Failed to delete data');
                setSnackbarSeverity('error'); // Red color for error
            }
        } catch (error) {
            if (error instanceof Error) {
                setSnackbarMessage('Failed to delete data: ' + error.message);
            } else {
                setSnackbarMessage('Failed to delete data: An unknown error occurred.');
            }
            setSnackbarSeverity('error'); // Red color for error
        } finally {
            setSnackbarOpen(true);
        }
    };










    const filteredRows = initialRows.filter((row) => row.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const [selectedRows, setSelectedRows] = useState<Data[]>([]);
    const [selectAll, setSelectAll] = useState(false);
    const CheckboxComponent: React.FC<{ row: Data; isSelected: boolean; onSelect: (row: Data) => void }> = ({
        row,
        isSelected,
        onSelect,
    }) => (
        <Checkbox
            checked={isSelected}
            onChange={() => onSelect(row)}
            inputProps={{ 'aria-label': 'Select this row' }}
        />
    );

    const handleDeleteRow = async (rowData: RowData) => {
        const sessionData = JSON.parse(getCookie('session') || '{}');
        const userCode = sessionData.username;

        if (!userCode) {
            console.error('User code is missing from cookies.');
            setSnackbarMessage('Error: User code not found.');
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
            return;
        }

        try {
            const response = await fetch(`https://161.82.175.149/HandHeld/api/PO/Line?userCode=${userCode}&poId=${rowData.poId}&poLine=${rowData.poLine}&batchNo=${rowData.batchNum}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Update both states after successful deletion
                setTableData(prevData => {
                    const updatedData = prevData.filter(item =>
                        item.poId !== rowData.poId ||
                        item.poLine !== rowData.poLine ||
                        item.batchNum !== rowData.batchNum
                    );
                    console.log('Updated Table Data:', updatedData); // Debugging
                    return updatedData;
                });

                setSnackbarMessage('Data deleted successfully!');
                setSnackbarSeverity('success');
            } else {
                setSnackbarMessage(data.errorMsg || 'Failed to delete data');
                setSnackbarSeverity('error');
            }
            setSnackbarOpen(true);
        } catch (error) {
            console.error('Error deleting data:', error);
            setSnackbarMessage(`An error occurred: ${(error as Error).message}`);
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
        }
    };




    // const handleCloseSnackbar = () => {
    //     setSnackbarOpen(false);
    // };
    const [showDataTable, setShowDataTable] = useState(false);

    const handleRowSelect = (row: Data) => {
        const selectedIndex = selectedRows.indexOf(row);
        let newSelected: Data[] = [];

        if (selectedIndex === -1) {
            newSelected = [...selectedRows, row];
        } else {
            newSelected = selectedRows.filter((selectedRow) => selectedRow !== row);
        }

        setSelectedRows(newSelected);
    };

    const handleSelectAllClick = () => {
        if (selectAll) {
            setSelectedRows([]);
        } else {
            setSelectedRows(filteredRows);
        }

        setSelectAll(!selectAll);
    };

    const handleAnotherButtonClick = () => {
        if (poNo.trim() !== '') {
            setOpenModal(true);
        } else {
            alert('กรุณากรอกข้อมูล PONo ก่อนค้นหา');
        }
    };


    const handleChooseButtonClick = () => {
        setShowModal(false); // Close Modal
    };

    const poColumns: GridColDef[] = [
        { field: 'id', headerName: 'Line', width: 70 },
        { field: 'firstName', headerName: 'PONo', width: 130 },
        { field: 'lastName', headerName: 'PODate', width: 130 },
        { field: 'POLine', headerName: 'POLine', width: 130 },
        {
            field: 'ItemCode',
            headerName: 'ItemCode',
            width: 130,
        },
        { field: 'ItemName', headerName: 'ItemName', width: 130 },
        { field: 'POQty', headerName: 'POQty', width: 130 },
        {
            field: 'Unit',
            headerName: 'Unit',
            description: 'This column has a value getter and is not sortable.',
            sortable: false,
            width: 160,
            valueGetter: (params) => `${params.row.firstName || ''} ${params.row.lastName || ''}`,
        },
    ];
    const [isLoading, setIsLoading] = useState(false);


    // const fetchData = async () => {
    //     setIsLoading(true);
    //     try {
    //         // Use the userCode from state
    //         const url = `https://161.82.175.149/HandHeld/api/PO/Select?UserCode=${userCode}`;
    //         const response = await fetch(url);
    //         if (!response.ok) {
    //             throw new Error('Network response was not ok');
    //         }
    //         const data = await response.json();
    //         setTableData(data);
    //         handleApiResponse({ message: 'Data fetched successfully!', success: true });
    //     } catch (error) {
    //         handleApiResponse({ message: 'Failed to fetch data.', success: false });
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };


    // ฟั่งก์ชั่น ลบข้อมูลทั้งหมด 
    const deleteData = async (userCode: string) => {
        try {
            // ส่งคำขอ DELETE ไปยัง API
            const response = await fetch(`https://161.82.175.149/HandHeld/api/PO/Select?UserCode=${userCode}`, {
                method: 'DELETE',
            });

            // แปลงผลลัพธ์เป็น JSON
            const data = await response.json();

            // คืนค่าผลลัพธ์จาก API
            return data;
        } catch (error) {
            // จัดการข้อผิดพลาด
            console.error('Error deleting data:', error);
            return { success: false, errorMsg: 'Failed to delete data' };
        }
    };



    // useEffect(() => {
    //     fetchData();
    // }, []);




    const [data, setData] = useState<POItem[]>([]);
    const [vendor, setVendor] = useState('');
    const [po, setPO] = useState('');


    const handleSearch = async () => {
        setIsLoading(true);

        // Define the default vendor value
        const defaultVendor = '04APAA3-045/50';

        // Define the API URL based on whether poNo is provided
        const apiUrl = poNo
            ? `https://161.82.175.149/HandHeld/api/PO/OpenList?vendor=${vendorRef}&po=${poNo}`
            : `https://161.82.175.149/HandHeld/api/PO/OpenList?vendor=${defaultVendor}`;

        try {
            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const responseData: any[] = await response.json();

            if (Array.isArray(responseData)) {
                const parsedData: FetchedData[] = responseData.map((item: any, index: number) => ({
                    id: index + 1,
                    line: item.Line,
                    poId: item.PONo,  // Assuming poId should come from poNo or another field
                    poNo: item.PONo,
                    poLine: item.POLine,
                    itemCode: item.ItemCode,
                    itemName: item.ItemName,
                    unit: item.Unit,
                    quantity: String(item.POQty), // Assuming quantity should map to poQty
                    batchNum: '', // Provide default or actual value if available
                    expireDate: '', // Provide default or actual value if available
                    recQauntity: '', // Provide default or actual value if available
                    poDate: item.PODate,
                    poEntry: item.POEntry,
                    poQty: item.POQty, // Ensure this is a number
                    vendorRef2: '', // Provide default or actual value if available
                }));

                setTableData(parsedData); // Set parsed data to state
            } else {
                console.warn("Response data is not an array.");
                setTableData([]);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };









    useEffect(() => {
        console.log('Table data:', tableData);
    }, [tableData]);






    const columns = [
        { field: 'Line', headerName: 'Line', width: 70 },
        { field: 'PONo', headerName: 'PONo', width: 150 },
        { field: 'PODate', headerName: 'PODate', width: 150 },
        { field: 'POEntry', headerName: 'POEntry' },
        { field: 'POLine', headerName: 'POLine' },
        { field: 'ItemCode', headerName: 'ItemCode', width: 150 },
        { field: 'ItemName', headerName: 'ItemName', width: 180 },
        { field: 'POQty', headerName: 'POQty' },
        { field: 'Unit', headerName: 'Unit' }
    ];


    const newColumns = [
        { field: 'line', headerName: 'Line', width: 70 },
        { field: 'poNo', headerName: 'PONo', width: 150 },
        { field: 'poDate', headerName: 'PODate', width: 150 },
        { field: 'poEntry', headerName: 'POEntry', width: 100 },
        { field: 'poLine', headerName: 'POLine', width: 100 },
        { field: 'itemCode', headerName: 'ItemCode', width: 150 },
        { field: 'itemName', headerName: 'ItemName', width: 200 },
        { field: 'poQty', headerName: 'POQty', type: 'number', width: 100 },
        { field: 'unit', headerName: 'Unit', width: 100 },
    ];

    const sampleData = [
        { id: 1, name: 'Item 1', price: 100 },
        { id: 2, name: 'Item 2', price: 200 },
        { id: 3, name: 'Item 3', price: 300 },
    ];
    const vendorCodeField = (
        <TextField
            fullWidth
            label="Vendor Code"
            id="search"
        // onChange={(e) => fetchVendorData(e.target.value)}
        />
    );
    const handleDataGridLoading = (newSelectionModel: GridRowId[]) => {
        setSelectionModel(newSelectionModel);
        // Optionally handle other logic related to selection model change
    };



    const renderContent = () => (
        isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress />
            </Box>
        ) : (
            <DataGrid
                rows={data}
                columns={columns}
                onRowSelectionModelChange={handleDataGridLoading}
            />
        )
    );




    const handleVendorCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const character = e.target.value.charAt(0); // Get the first character
        searchByCharacter(character); // Call the search function with the character
    };





    const [poNo, setPONo] = useState(''); // Correctly define setPONo
    const [openModal, setOpenModal] = useState(false); // สถานะเพื่อเปิด Modal
    const handlePONoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPONo(event.target.value);
    };

    const handleModalClose = () => {
        // Handle the close action
    };

    const searchByCharacter = (character: string) => {
        const filteredRecords = POData.filter(record => {
            const vendorCode = record.Code;
            return vendorCode[0].toUpperCase() === character.toUpperCase();
        });

        // Update the table with filtered data (replace with your actual logic)
        console.log('Filtered Records:', filteredRecords); // Replace with your actual table update logic
    };


    interface DataRow {
        id: number;
        poId: string;
        batchNum: string;
        // ฟิลด์อื่นๆ
    }

    const [selectedDeleteData, setSelectedDeleteData] = useState<{
        userCode: string;
        poId: number;
        poLine: number;
        batchNo: string;
    } | null>(null);


    // const handleRowSelection = (selectionModel: GridRowId[]) => {
    //     if (selectionModel.length === 0) {
    //         console.warn('No rows selected.');
    //         setSelectedDeleteData(null);
    //         return;
    //     }

    //     if (!Array.isArray(data)) {
    //         console.error('Data is not an array.');
    //         return;
    //     }

    //     const selectedRow = data.find(row => row.id === selectionModel[0]);
    //     if (!selectedRow) {
    //         console.warn('Selected row not found in data.');
    //         setSelectedDeleteData(null);
    //         return;
    //     }

    //     // Convert values to the expected type if necessary
    //     const poLine = selectedRow.poLine; // Assuming poLine is of type string, if it should be a number, convert it
    //     const batchNo = selectedRow.poEntry; // Assuming poEntry is used as batchNo, if it should be a number, convert it

    //     // Ensure poLine and batchNo are the correct types if needed
    //     const parsedPoLine = parseInt(poLine, 10); // Convert to number if necessary
    //     const parsedBatchNo = parseInt(batchNo, 10); // Convert to number if necessary

    //     // Ensure `userCode` is provided and matches your application's logic
    //     setSelectedDeleteData({
    //         userCode: userCode || '',
    //         poLine: isNaN(parsedPoLine) ? 0 : parsedPoLine, // Use default value if conversion fails
    //         batchNo: isNaN(parsedBatchNo) ? 0 : parsedBatchNo, // Use default value if conversion fails
    //     });
    // };

    // ดึงข้อมูลจาก API มาเพื่อ Edit
    const [dialogFormData, setDialogFormData] = useState({
        line: '',
        poId: '',
        poLine: '',
        poNo: '',
        itemCode: '',
        itemName: '',
        batchNum: '',
        quantity: '',
        unit: '',
        recQauntity: '',
        expireDate: ''
    });

    const handleFormChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        // ถ้าเป็นฟิลด์ quantity ให้ตรวจสอบไม่ให้เกิน poQty
        if (name === 'quantity') {
            const poQty = dialogFormData.quantity; // สมมติว่าคุณมีค่า poQty ใน dialogFormData

            if (Number(value) > Number(poQty)) {
                alert(`Quantity cannot be greater than POQty (${poQty})`); // แจ้งเตือนผู้ใช้
                return; // หยุดการเปลี่ยนแปลงค่า
            }
        }

        // อัปเดตค่า dialogFormData ตามปกติ
        setDialogFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    // ส่ง PO และส่งข้อมูลไปยัง ฐานข้อมูล
    const handleSave = async () => {
        try {
            const dataToSend = {
                userCode: userCode,
                lines: [
                    {
                        line: dialogFormData.line,
                        poId: dialogFormData.poId,
                        poNo: dialogFormData.poNo,
                        poLine: dialogFormData.poLine,
                        itemCode: dialogFormData.itemCode,
                        itemName: dialogFormData.itemName,
                        unit: dialogFormData.unit,
                        quantity: dialogFormData.quantity.toString(),
                        batchNum: dialogFormData.batchNum || '',
                        expireDate: dialogFormData.expireDate || '',
                        recQauntity: dialogFormData.recQauntity.toString()
                    }
                ]
            };

            const response = await fetch('https://161.82.175.149/HandHeld/api/PO/Line', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSend)
            });

            const responseData = await response.json();

            if (responseData.success) {
                // Correctly map the updated data, including batchNum
                const updatedData = chosenData.map(row =>
                    row.poLine === dataToSend.lines[0].poLine && row.poId === dataToSend.lines[0].poId
                        ? {
                            ...row,
                            batchNum: dataToSend.lines[0].batchNum,  // Update batchNum
                            expireDate: dataToSend.lines[0].expireDate,
                            recQauntity: dataToSend.lines[0].recQauntity
                        }
                        : row
                );

                // Update state with new data
                setChosenData(updatedData);

                // Close the dialog and show a success snackbar
                setDialogOpen(false);
                setSnackbarMessage('Data saved successfully!');
                setSnackbarSeverity('success');
                setSnackbarOpen(true);
            } else {
                // Handle errors from the API
                setSnackbarMessage(responseData.errorMsg || 'An error occurred');
                setSnackbarSeverity('error');
                setSnackbarOpen(true);
            }
        } catch (error) {
            console.error('Error saving data:', error);
            setSnackbarMessage('An error occurred while saving data.');
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
        }
    };


    const MyContext = React.createContext(null);
    const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false);
    const [selectedRowData, setSelectedRowData] = useState<RowData | VendorData | null>(null);

    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [direction, setDirection] = useState('right');
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error' | 'warning'>('success');
    const handleDirectionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = (event.target as HTMLInputElement).value;
        setDirection(value || ''); // Provide a default value (empty string in this case)
    };

    const [hidden, setHidden] = useState(false);
    // useEffect(() => {
    //     console.log('SelectedRowData:', selectedRowData);
    //     console.log('Data:', data);
    //     console.log('Columns:', columns);
    // }, [data, columns]);
    // ... other logic
    const DisplaySelectedRowData: React.FC<DisplaySelectedRowDataProps> = ({ selectedRowData }) => {
        return (
            <div className="selected-row-data">
                {/* Render row data using selectedRowData props */}
                <h2>Selected PO: {selectedRowData.PONo}</h2>
                <p>Vendor: {selectedRowData.vendorRef2}</p>
                {/* Display other relevant data fields */}
            </div>
        );
    };

    const handleRowClick = async (row: RowData) => {
        // Set state when a row is clicked
        setSelectedRowData(row);
        console.log('Row clicked:', row);
    
        // Set Dialog messages and open the Dialog
        setDialogMessage(`You clicked on row with PO ID: ${row.poId}`);
        setDialogSeverity('success');
        setDialogTitle('Edit');
    
        // Set form data for the Dialog
        setDialogFormData({
            line: row.line ?? '',
            poId: row.poId ?? '',
            poLine: row.poLine ?? '',
            poNo: row.poNo ?? '',
            itemCode: row.itemCode ?? '',
            itemName: row.itemName ?? '',
            batchNum: row.batchNum ?? '',
            quantity: row.quantity ?? '',
            unit: row.unit ?? '',
            recQauntity: row.recQauntity ?? '',
            expireDate: row.expireDate ?? ''
        });
    
        setDialogOpen(true);
    
        // Retrieve user code from cookie
        const sessionData = JSON.parse(getCookie('session') || '{}');
        const userCode = sessionData.username || '';
        console.log('User code from cookie:', userCode);
    
        // Construct the request payload
        const requestPayload = {
            userCode: userCode,
            lines: [row]
        };
    
        console.log('Request Payload:', requestPayload);
    
        try {
            // Perform the API request
            const response = await fetch('https://161.82.175.149/HandHeld/api/PO/Line', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestPayload),
            });
    
            console.log('API Response status:', response.status);
    
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Network response was not ok: ${errorText}`);
            }
    
            const data = await response.json();
            console.log('API response data:', data);
    
            if (data.success) {
                if (data.Details && Array.isArray(data.Details)) {
                    setChosenData((prevData) => {
                        const dataMap = new Map(prevData.map((item: FetchedData) => [item.line, item]));
    
                        data.Details.forEach((item: RowData) => {
                            // Map RowData to FetchedData
                            const mappedItem: FetchedData = {
                                ...dataMap.get(item.line), // Use existing FetchedData
                                ...item, // Override with new RowData values
                                id: Number(dataMap.get(item.line)?.id || 0), // Convert to number
                                poDate: dataMap.get(item.line)?.poDate || '',
                                poEntry: dataMap.get(item.line)?.poEntry || '',
                                poQty: Number(dataMap.get(item.line)?.poQty || 0), // Convert to number
                                vendorRef2: dataMap.get(item.line)?.vendorRef2 || '',
                            };
                            dataMap.set(item.line, mappedItem);
                        });
    
                        return Array.from(dataMap.values());
                    });
    
                    setDialogMessage('Data updated successfully');
                    setDialogSeverity('success'); // Use "success" severity
                    setDialogTitle('Success');
                } else {
                    setDialogMessage('No details found in the API response');
                    setDialogSeverity('warning'); // Use "warning" severity
                    setDialogTitle('Warning');
                }
            } else {
                console.error('API error:', data.errorMsg || 'Unknown error');
                setDialogMessage(`Error: ${data.errorMsg || 'Unknown error'}`);
                setDialogSeverity('error'); // Use "error" severity
                setDialogTitle('Error');
            }
        } catch (error) {
            console.error('API request failed:', error);
            setDialogMessage(`Error: ${(error as Error).message || 'Failed to fetch data'}`);
            setDialogSeverity('error'); // Use "error" severity
            setDialogTitle('Error');
        } finally {
            setDialogOpen(true);
        }
    };
    
    




    // Define the RowData interface
    interface RowData {
        poId: string;
        line: string;
        poNo: string;
        poLine: string;
        itemCode: string;
        itemName: string;
        batchNum: string;
        quantity: string;
        unit: string;
        recQauntity: string;
        expireDate: string;
    }


    interface FetchedData extends RowData {
        id: number;
        poDate: string;
        poEntry: string;
        poQty: number;
        vendorRef2: string;
    }


    // สมมุติว่าคุณต้องการให้ `setSelectedRowData` รับชนิด `VendorData`
    const handleEditIconClick = (row: VendorData) => {
        // setEditDialogOpen(true);
        // setSelectedRowData(row); // Store the selected vendor data for editing
    };

    const handleCloseSnackbar = () => {
        setOpenSnackbar(false);
    };

    const handleOpenModal = () => setOpen(true);
    const handleCloseModal = () => {
        setTableData([]); // Clear table data when modal is closed
        setSelectedRowData(null); // Reset selected row data
        setSelectionModel([]); // Clear selected rows
        setOpen(false); // Close the modal
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const isChecked = e.target.checked;
        setSelectionModel((prev) => {
            if (isChecked) {
                return [...prev, index];
            } else {
                return prev.filter((i) => i !== index);
            }
        });
    };
    const handleClick = (event: React.MouseEvent<unknown>, id: number) => {
        const selectedIndex = selected.indexOf(id);
        let newSelected: readonly number[] = [];

        if (selectedIndex === -1) {
            newSelected = newSelected.concat(selected, id);
        } else if (selectedIndex === 0) {
            newSelected = newSelected.concat(selected.slice(1));
        } else if (selectedIndex === selected.length - 1) {
            newSelected = newSelected.concat(selected.slice(0, -1));
        } else if (selectedIndex > 0) {
            newSelected = newSelected.concat(
                selected.slice(0, selectedIndex),
                selected.slice(selectedIndex + 1),
            );
        }
        setSelected(newSelected);
    };


    const logOperation = async (id: string) => {
        console.log(`Performing async operation for ID: ${id}`);
    };
    const onDeleteClick = async (poId: string) => {
        try {
            await logOperation(poId);  // Log the operation
            // await deleteItem(poId);    // Perform the delete operation
            console.log('Operation successful');
        } catch (error) {
            console.error('Error performing operation:', error);
        }
    };

    // ฟังก์ชันตัวอย่างที่ใช้สำหรับการลบข้อมูล
    // const deleteItem = async (poId: string) => {
    //     console.log(`Performing async operation for ID: ${poId}`);
    //     const response = await fetch(`https://161.82.175.149/HandHeld/api/PO/delete/${poId}`, {
    //         method: 'DELETE',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //     });

    //     if (!response.ok) {
    //         throw new Error('Failed to delete');
    //     }

    //     return response.json();
    // };

    const initialValue: string = 'someDefaultValue'; // Define the initial value
    const [value, setValue] = useState<string>(initialValue);

    const someAsyncOperation = async (id: string) => {
        console.log(`Performing async operation for ID: ${id}`);
    };
    const handleButtonClick = (id: number) => {
        onDeleteClick(id.toString()); // แปลงเป็น string ก่อนส่ง
    };

    const StyledSpeedDial = styled(SpeedDial)(({ theme, direction }) => ({
        position: 'absolute',
        // Default styles for the SpeedDial
        top: '-24px',
        left: '0px',
        // Adjust styles based on direction
        ...(direction === 'right' && {
            top: '-24px',
            left: '2px',
        }),
        ...(direction === 'left' && {
            top: '-24px',
            right: '32px',
        }),
        ...(direction === 'up' && {
            bottom: '-24px',
            right: '32px',
        }),
        ...(direction === 'down' && {
            top: '-24px',
            left: '32px',
        }),
    }));

    const handleDeleteClick = async () => {
        if (!selectedRowData) {
            setSnackbarSeverity('warning');  // ตั้งเป็น warning ถ้าไม่มีแถวถูกเลือก
            setSnackbarMessage('Please select a row before attempting to delete.');
            setOpenSnackbar(true);
            return;
        }

        const { poId, poLine, batchNum } = selectedRowData as RowData;
        const poLineStr = poLine.toString();
        const batchNoStr = batchNum || '';

        const sessionData = JSON.parse(getCookie('session') || '{}');
        const userCode = sessionData.username;

        if (!userCode) {
            setSnackbarSeverity('error');  // ตั้งเป็น error ถ้าไม่มี userCode
            setSnackbarMessage('User code is missing. Please log in again.');
            setOpenSnackbar(true);
            return;
        }

        const url = `https://161.82.175.149/HandHeld/api/PO/Line?userCode=${userCode}&poId=${poId}&poLine=${poLineStr}&batchNo=${batchNoStr}`;

        try {
            const response = await fetch(url, { method: 'DELETE' });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`API Error: ${response.status} - ${errorText}`);
            }

            const responseData = await response.json();

            if (responseData.success) {
                setSnackbarSeverity('success');  // ตั้งเป็น success ถ้าลบสำเร็จ
                setSnackbarMessage('Data deleted successfully.');

                // อัปเดต state กับข้อมูลที่ถูกกรอง
                setChosenData(prevData =>
                    prevData.filter(row =>
                        !(row.poId === poId && row.poLine.toString() === poLineStr && row.batchNum === batchNoStr)
                    )
                );

                // ล้างการเลือกหลังจากลบเสร็จ
                setSelectedRowData(null);
            } else {
                setSnackbarSeverity('warning');  // ตั้งเป็น warning ถ้ามีปัญหาหรือข้อมูลอาจถูกลบไปแล้ว
                setSnackbarMessage('Data may already be deleted or an error occurred.');
            }
        } catch (error) {
            setSnackbarSeverity('error');  // ตั้งเป็น error ถ้าเกิดข้อผิดพลาด
            setSnackbarMessage(error instanceof Error ? `An error occurred: ${error.message}` : 'An unknown error occurred.');
        } finally {
            setOpenSnackbar(true);
        }
    };

    
    
    
    




    // // UseEffect to log chosenData updates
    useEffect(() => {
        console.log('Updated Chosen Data:', chosenData);
    }, [chosenData]);

    // Utility function to remove duplicates based on poLine
    const removeDuplicates = (data: any[]) => {
        const seen = new Set<string>(); // Use Set to track unique poLine values
        return data.filter(item => {
            const duplicate = seen.has(item.poLine);
            seen.add(item.poLine);
            return !duplicate;
        });
    };

    const handleDuplicateRow = async (row: POItem) => {
        console.log('Attempting to duplicate row with ID:', row.poId);

        const sessionData = JSON.parse(getCookie('session') || '{}');
        const userCode = sessionData.username;

        if (!userCode) {
            console.error('User code not found in session.');
            return;
        }

        const { poId, poLine } = row;

        const apiUrl = `https://161.82.175.149/HandHeld/api/PO/Line/Duplicate?userCode=${userCode}&poId=${poId}&poLine=${poLine}`;

        try {
            const response = await fetch(apiUrl, { method: 'POST' });

            if (!response.ok) {
                throw new Error(`Failed to duplicate row: ${response.statusText}`);
            }

            const result = await response.json();
            console.log('API response:', result);

            if (result?.Details && Array.isArray(result.Details)) {
                // Filter to include only the row with the same poId and poLine
                const filteredDuplicatedRows = result.Details.filter(
                    (duplicatedRow: POItem) =>
                        duplicatedRow.poId === poId && duplicatedRow.poLine === poLine
                );

                // Debug log to understand the data
                console.log('Filtered duplicated rows:', filteredDuplicatedRows);

                if (filteredDuplicatedRows.length > 0) {
                    // Ensure we are not duplicating the same row again
                    const existingRows = chosenData.filter(
                        item => item.poId === poId && item.poLine === poLine
                    );

                    if (existingRows.length > 0) {
                        // Remove existing rows to prevent duplicates
                        const updatedData = chosenData.filter(
                            item => !(item.poId === poId && item.poLine === poLine)
                        );

                        // Add only the new duplicated rows
                        const newData = [
                            ...updatedData,
                            ...filteredDuplicatedRows
                        ];

                        // Update the state with the new data
                        setChosenData(newData);
                        console.log('Row(s) duplicated successfully:', filteredDuplicatedRows);
                    } else {
                        // Add new rows without removing existing ones
                        const updatedData = [
                            ...chosenData,
                            ...filteredDuplicatedRows
                        ];

                        // Update the state with the new data
                        setChosenData(updatedData);
                        console.log('Row(s) duplicated successfully:', filteredDuplicatedRows);
                    }
                } else {
                    console.warn('No valid duplicated rows returned from the API.');
                }
            } else {
                console.warn('No valid duplicated rows returned from the API.');
            }
        } catch (error) {
            console.error('Error duplicating row:', error);
        }
    };


















    // Example of how you might use this in your action

    // const action = (row: RowData) => handleDuplicateRow(row.poId);


    // Example usage with icon



    // Ensure generateNewId returns a string if poId is a string
    const generateNewId = (): string => {
        // Generating a unique ID using the current timestamp and a random number
        return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    };


    const isRowData = (item: any): item is RowData => {
        return (item as RowData).poId !== undefined;
    };



    const handleEditRow = async (row: RowData | VendorData, batchNo: string = '') => {
        const actualRow = row as RowData; // Assert type to RowData

        const poId = Number(actualRow.poId);
        const poLine = Number(actualRow.poLine);

        // Ensure poId and poLine are valid
        if (isNaN(poId) || isNaN(poLine)) {
            console.error('Invalid poId or poLine value:', poId, poLine);
            setDialogMessage('Invalid PO ID or PO Line.');
            setDialogSeverity('error');
            setDialogTitle('Error');
            setDialogOpen(true);
            return;
        }

        const apiUrl = `https://161.82.175.149/HandHeld/api/PO/Line?poId=${poId}&poLine=${poLine}&batchNo=${encodeURIComponent(batchNo)}`;
        console.log('Fetching URL:', apiUrl);

        try {
            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`Network response was not ok: ${response.statusText}`);
            }

            const data = await response.json();
            console.log('API response data:', data);

            handleRowClick(actualRow);

        } catch (error) {
            console.error('API request failed:', error);

            let errorMessage = 'Failed to fetch data';
            if (error instanceof Error) {
                errorMessage = error.message || errorMessage;
            }

            setDialogMessage(`Error: ${errorMessage}`);
            setDialogSeverity('error');
            setDialogTitle('Error');
            setDialogOpen(true);
        }
    };
















    const actions = [
        {
            name: 'Duplicate',
            icon: <DifferenceIcon />,
            action: handleDuplicateRow, // Expects to receive the full row object
        },
        {
            icon: <EditIcon />,
            name: 'Edit',
            action: (row: RowData) => handleEditRow(row), // Call handleEditRow with the row data
        },

        {
            icon: (
                <IconButton
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteClick();
                    }}
                >
                    <DeleteForeverIcon style={{ cursor: 'pointer' }} />
                </IconButton>

            ),
            name: 'Delete',
            action: () => { } // ฟังก์ชันนี้ไม่จำเป็นเพราะ handleDeleteClick เรียกใช้ใน onClick ของ IconButton
        }

    ];










    const handleApiResponse = (response: any) => {
        // Set the message and severity based on the API response
        setSnackbarMessage(response.message);
        setSnackbarSeverity(response.success ? 'success' : 'error');
        setSnackbarOpen(true);
    };
    const handleRemoveRowAndNotify = () => {
        // Logic for removing a row
        // ...

        // Show Snackbar
        setSnackbarMessage('Row removed successfully!');
        setSnackbarSeverity('error');
        setSnackbarOpen(true);
    };
    // ฟั่งก์ Eit
    const [openDialog, setOpenDialog] = useState(false);
    const [editRowData, setEditRowData] = useState(null);

    // const handleEditClick = (row) => {
    //     setEditRowData(row); // เก็บข้อมูลของแถวที่ต้องการแก้ไข
    //     setOpenDialog(true); // เปิด Dialog
    // };

    const handleCloseDialog = () => {
        setDialogOpen(false);
    };



    const isSelected = (id: number) => selected.indexOf(id) !== -1;
    //   const isItemSelected = isSelected(row.id);

    const handleSaveClick = async () => {
        // Define the API URL
        const apiUrl = 'https://161.82.175.149/HandHeld/api/PO/';
    
        // Extract userCode from cookies
        const sessionData = JSON.parse(getCookie('session') || '{}');
        const userCode = sessionData.username;
    
        // Format receiptDate
        const formattedReceiptDate = receiptDate ? receiptDate.format('YYYY-MM-DD') : '';
    
        // Prepare request data
        const requestData = {
            userCode: userCode,
            receiptDate: formattedReceiptDate, // Use the formatted date
            reference: poNo,
        };
    
        // Validate vendorRef2 and receiptDate
        if (!vendorRef2 || !receiptDate) {
            alert('กรุณากรอกข้อมูล Vendor Ref. กับ Receipt Date ก่อนเพิ่มรายการ');
            return;
        }
    
        try {
            const response = await fetch(apiUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            });
    
            // Log request data for debugging
            console.log(requestData);
    
            // Parse the response
            const data = await response.json();
    
            if (data.success) {
                setSnackbarSeverity('success'); // Set severity to 'success'
                setSnackbarMessage('Data saved successfully! SAP Document No: ' + data.sapdocno);
            } else {
                setSnackbarSeverity('error'); // Set severity to 'error'
                setSnackbarMessage(data.error || 'An error occurred while saving data.');
            }
        } catch (error) {
            if (error instanceof Error) {
                setSnackbarSeverity('error'); // Set severity to 'error'
                setSnackbarMessage('Failed to save data: ' + error.message);
            } else {
                setSnackbarSeverity('error');
                setSnackbarMessage('Failed to save data: An unknown error occurred.');
            }
        } finally {
            setSnackbarOpen(true); // Open Snackbar
        }
    };
    
    






    const handlePageChange = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
        setPage(newPage);
    };
    const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0); // Reset to the first page when changing rows per page
    };
    return (
        <Box
            sx={{

                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                bgcolor: '#FFFFF', // Background color (if needed)
                p: 2, // Padding (if needed)
            }}
        >
            <Card sx={{ mb: 2 }}>
                {/* Margin bottom */}
                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row', // ให้แสดงเป็นแถวเสมอ
                            alignItems: 'center',
                            width: '100%', // ให้ Box ขยายเต็มความกว้าง
                            gap: 2, // ช่องว่างระหว่างองค์ประกอบ
                            padding: 2,
                            flexWrap: 'nowrap', // ป้องกันการ wrapping และให้ items อยู่ในแถวเดียว
                        }}
                    >
                        <TextField
                            label="Vendor Code"
                            id="search"
                            onChange={(e) => setVendorRef(e.target.value)}
                            value={vendorRef}
                            sx={{
                                flex: 1,
                                minWidth: '200px', // กำหนด min-width ของ TextField
                                maxWidth: '800px', // เพิ่ม max-width ในหน้าจอใหญ่
                                width: 'auto', // TextField มีความกว้างตามเนื้อหา
                            }}
                        />

                        <Button
                            variant="contained"
                            color="success"
                            onClick={handleSearchClick}
                            sx={{
                                height: '100%', // ให้ Button มีความสูงเท่ากับ TextField
                                paddingX: 2,
                                flexShrink: 0, // ไม่ให้ Button หดตัว
                                minWidth: '120px', // กำหนด min-width สำหรับ Button
                            }}
                        >
                            <SearchIcon sx={{ fontSize: '24px' }} /> {/* ปรับขนาดของไอคอนตามต้องการ */}
                        </Button>
                    </Box>
                    <Modal
                        open={showVendorModal}
                        onClose={() => setShowVendorModal(false)}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                    >
                        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', bgcolor: 'background.paper', boxShadow: 24, p: 4, minWidth: 400 }}>
                            <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ mb: 2 }}>
                                Vendor Data
                            </Typography>
                            {Array.isArray(vendorData) && vendorData.length > 0 ? (
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell sx={{ bgcolor: 'green', color: 'white' }}>Code</TableCell>
                                                <TableCell sx={{ bgcolor: 'green', color: 'white' }}>Name</TableCell>
                                                <TableCell sx={{ bgcolor: 'green', color: 'white' }}>TaxId</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {vendorData.map((vendor: VendorData, index: number) => (
                                                <TableRow key={index}>
                                                    <TableCell>{vendor.Code}</TableCell>
                                                    <TableCell>{vendor.Name}</TableCell>
                                                    <TableCell>{vendor.TaxId}</TableCell>
                                                </TableRow>
                                            ))}

                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            ) : (
                                <Typography>No vendor data found</Typography>
                            )}
                            <Button
                                onClick={() => setShowVendorModal(false)}
                                sx={{
                                    mt: 2,
                                    backgroundColor: 'red',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'red',
                                        color: 'white',
                                    }
                                }}
                            >
                                Close
                            </Button>

                        </Box>
                    </Modal>
                    <Box role="presentation" onClick={() => setShowModal(true)} onKeyDown={() => setShowModal(true)}>
                        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
            {/* {vendorRef ? (
                <>
                </>
            ) : (
                // Display a placeholder message or component indicating hidden data
                <div>Data hidden until Vendor Ref is entered</div>
            )} */}

            <Card sx={{ mb: 2 }}>
                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row', // ให้แสดงเป็นแถวเสมอ
                            alignItems: 'center',
                            gap: 2, // ช่องว่างระหว่างองค์ประกอบ
                            width: '100%', // ให้ Box ขยายเต็มความกว้าง
                            flexWrap: 'wrap', // อนุญาตให้ wrap เมื่อพื้นที่ไม่พอ
                            justifyContent: 'center', // จัดกลางปุ่มทั้งสอง
                            '@media (max-width: 480px)': {
                                gap: 1, // ลดช่องว่างระหว่างปุ่มเมื่อหน้าจอเล็ก
                            }
                        }}
                    >
                        <TextField
                            label="Vendor Ref"
                            variant="outlined"
                            onChange={(e) => setVendorRef2(e.target.value)}
                            sx={{
                                flex: 1,
                                minWidth: '200px',
                                maxWidth: '375px',
                                width: '100%',
                                '@media (min-width: 375px)': {
                                    width: 'auto', // ปรับความกว้างในหน้าจอขนาดใหญ่
                                },
                            }}
                        />
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                label="Receipt Date"
                                value={receiptDate}
                                onChange={(newValue: Dayjs | null) => setReceiptDate(newValue)}
                                slotProps={{
                                    textField: {
                                        variant: 'outlined',
                                        sx: {
                                            backgroundColor: receiptDate ? '#e0e0e0' : 'transparent',
                                            width: '100%', // ให้ DatePicker ขยายเต็มความกว้าง
                                            '@media (min-width: 600px)': {
                                                width: 'auto', // ปรับความกว้างในหน้าจอขนาดใหญ่
                                            },
                                        },
                                    },
                                }}
                            />
                        </LocalizationProvider>

                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: 'green',
                                '&:hover': { backgroundColor: 'darkgreen' },
                                flexShrink: 0, // ไม่ให้ Button หดตัว
                                minWidth: '60px', // กำหนด min-width เพื่อให้ปุ่มมีขนาดพอเหมาะ
                                '@media (max-width: 480px)': {
                                    minWidth: '40px', // ปรับขนาดปุ่มเมื่อหน้าจอเล็ก
                                }
                            }}
                            onClick={handleOpen}
                        >
                            <AddIcon />
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: 'red',
                                '&:hover': { backgroundColor: 'darkred' },
                                flexShrink: 0, // ไม่ให้ Button หดตัว
                                minWidth: '60px', // กำหนด min-width เพื่อให้ปุ่มมีขนาดพอเหมาะ
                                '@media (max-width: 480px)': {
                                    minWidth: '40px', // ปรับขนาดปุ่มเมื่อหน้าจอเล็ก
                                }
                            }}
                            onClick={handleDeleteIconClick}
                        >
                            <RemoveIcon />
                        </Button>
                    </Box>


                    <Modal
                        open={open}
                        onClose={handleCloseModal}
                        aria-labelledby="child-modal-title"
                        aria-describedby="child-modal-description"
                    >
                        <Box
                            sx={{
                                width: '80%',  // ลดขนาดของ Modal
                                maxWidth: '500px', // ลดขนาดสูงสุด
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0.5rem',  // ลด Padding
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                            }}
                        >
                            <Paper sx={{ width: '100%', padding: '0.5rem' }}> {/* ลด Padding */}
                                <Box display="flex" alignItems="center" sx={{ marginBottom: '0.5rem' }}> {/* ลด Margin */}
                                    <TextField
                                        size="small"
                                        label="PO"
                                        value={poNo}
                                        onChange={(e) => setPONo(e.target.value)}
                                        sx={{
                                            flexGrow: 1,
                                            marginRight: '0.25rem', // ลด Margin
                                            width: '80px', // ลดขนาดของ TextField
                                            '& .MuiInputBase-root': {
                                                padding: '2px', // ลด Padding
                                            },
                                            '& .MuiInputLabel-root': {
                                                fontSize: '0.65rem', // ลดขนาดฟอนต์
                                            },
                                            '& .MuiInputLabel-shrink': {
                                                transform: 'translate(12px, -6px) scale(0.75)',
                                            },
                                        }}
                                        InputLabelProps={{
                                            sx: {
                                                fontSize: '0.65rem', // ลดขนาดฟอนต์ของ Label
                                            },
                                        }}
                                    />
                                    <Button variant="contained" onClick={handleSearch}>
                                        <SearchIcon />
                                    </Button>
                                </Box>

                                <TablePagination
                                    rowsPerPageOptions={[5, 10, 25]}
                                    component="div"
                                    count={tableData.length}
                                    rowsPerPage={rowsPerPage}
                                    page={page}
                                    onPageChange={handlePageChange}
                                    onRowsPerPageChange={handleRowsPerPageChange}
                                    sx={{ marginBottom: '0.5rem' }} // ลด Margin
                                />

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow hover sx={{ cursor: 'pointer' }}>
                                                <TableCell>Choose</TableCell>
                                                <TableCell>Line</TableCell>
                                                <TableCell>PO No</TableCell>
                                                <TableCell>PO Date</TableCell>
                                                <TableCell>PO Entry</TableCell>
                                                <TableCell>PO Line</TableCell>
                                                <TableCell>Item Code</TableCell>
                                                <TableCell>Item Name</TableCell>
                                                <TableCell>PO Qty</TableCell>
                                                <TableCell>Unit</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {isLoading ? (
                                                <TableRow>
                                                    <TableCell colSpan={13} sx={{ textAlign: 'center' }}>
                                                        <CircularProgress />
                                                    </TableCell>
                                                </TableRow>
                                            ) : tableData.length > 0 ? (
                                                tableData
                                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                                    .map((row, index) => (
                                                        <TableRow key={row.id}>
                                                            <TableCell>
                                                                <Checkbox
                                                                    checked={selectionModel.includes(index)}
                                                                    onChange={(e) => handleCheckboxChange(e, index)}
                                                                />
                                                            </TableCell>
                                                            <TableCell>{row.line}</TableCell>
                                                            <TableCell>{row.poNo}</TableCell>
                                                            <TableCell>{row.poDate}</TableCell>
                                                            <TableCell>{row.poEntry}</TableCell>
                                                            <TableCell>{row.poLine}</TableCell>
                                                            <TableCell>{row.itemCode}</TableCell>
                                                            <TableCell>{row.itemName}</TableCell>
                                                            <TableCell>{row.poQty}</TableCell>
                                                            <TableCell>{row.unit}</TableCell>
                                                        </TableRow>
                                                    ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell colSpan={13} sx={{ textAlign: 'center' }}>
                                                        No data available
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>
                                    </Table>
                                </TableContainer>

                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        padding: '0.5rem', // ลด Padding
                                    }}
                                >
                                    <Button
                                        onClick={handleChooseClick}
                                        variant="contained"
                                        sx={{
                                            backgroundColor: 'red',
                                            color: 'white',
                                            '&:hover': { backgroundColor: 'darkred' },
                                            width: '80px', // ลดขนาดปุ่ม
                                        }}
                                    >
                                        Choose
                                    </Button>
                                </Box>
                            </Paper>
                        </Box>
                    </Modal>

                </CardContent>
            </Card>

            <TableContainer component={Paper} sx={{ mt: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width: '100px', whiteSpace: 'nowrap' }}>Action</TableCell> {/* ปรับขนาดคอลัมน์ Action */}
                            <TableCell>Line</TableCell>
                            <TableCell>PONo</TableCell>
                            <TableCell>ItemCode</TableCell>
                            <TableCell>ItemName</TableCell>
                            <TableCell>POQty</TableCell>
                            <TableCell>Unit</TableCell>
                            <TableCell>BatchNum</TableCell>
                            <TableCell>ExpireDate</TableCell>
                            <TableCell>RecQauntity</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {chosenData.map((row, index) => {
                            if (!isRowData(row)) {
                                console.warn('Skipping non-RowData item:', row);
                                return null;
                            }

                            return (
                                <TableRow
                                    key={`${row.poId}-${index}`}
                                    onClick={() => handleRowClick(row)}
                                    sx={{
                                        cursor: 'pointer',
                                        backgroundColor: selectedRowData?.poId === row.poId ? 'lightgray' : 'white',
                                    }}
                                >
                                    <TableCell sx={{ width: '100px' }}> {/* กำหนดความกว้างของคอลัมน์ Action */}
                                        <Box sx={{ position: 'relative' }}>
                                            <SpeedDial
                                                ariaLabel="SpeedDial for row actions"
                                                icon={<SpeedDialIcon />}
                                                direction="right"
                                                sx={{
                                                    '.MuiFab-primary': { borderRadius: 1, width: 40, height: 40 },
                                                    '.MuiSpeedDialIcon-root': { borderRadius: 5 },
                                                }}
                                            >
                                                {actions.map((action) => (
                                                    <SpeedDialAction
                                                        key={action.name}
                                                        icon={action.icon}
                                                        tooltipTitle={action.name}
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            action.action(row);
                                                        }}
                                                        sx={{
                                                            bgcolor: 'primary.main',
                                                            color: 'white',
                                                            borderRadius: 1,
                                                            width: 40,
                                                            height: 40,
                                                            '&:hover': { bgcolor: 'secondary.main' },
                                                        }}
                                                    />
                                                ))}
                                            </SpeedDial>
                                        </Box>
                                    </TableCell>
                                    <TableCell>{row.line}</TableCell>
                                    <TableCell>{row.poNo}</TableCell>
                                    <TableCell>{row.itemCode}</TableCell>
                                    <TableCell>{row.itemName}</TableCell>
                                    <TableCell>{row.quantity}</TableCell>
                                    <TableCell>{row.unit}</TableCell>
                                    <TableCell>{row.batchNum}</TableCell>
                                    <TableCell>{row.expireDate}</TableCell>
                                    <TableCell>{row.recQauntity}</TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>


            <Dialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                aria-labelledby="dialog-title"
                aria-describedby="dialog-description"
            >
                <DialogTitle
                    id="dialog-title"
                    sx={{
                        color: '#fdfdfd',            // Title text color
                        backgroundColor: '#1976d2', // Title background color
                    }}
                >
                    Edit
                </DialogTitle>
                <DialogContent>
                    <form noValidate autoComplete="off">
                        {/* <TextField
                            margin="dense"
                            name="line"
                            label="Line"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.line}
                            onChange={handleFormChange}
                        />
                        <TextField
                            margin="dense"
                            name="poId"
                            label="PO ID"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.poId}
                            onChange={handleFormChange}
                        />
                        <TextField
                            margin="dense"
                            name="poLine"
                            label="PO Line"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.poLine}
                            onChange={handleFormChange}
                        /> */}
                        <TextField
                            margin="dense"
                            name="poNo"
                            label="PO No"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.poNo}
                            onChange={handleFormChange}
                        />
                        <TextField
                            margin="dense"
                            name="itemCode"
                            label="Item Code"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.itemCode}
                            onChange={handleFormChange}
                        />
                        <TextField
                            margin="dense"
                            name="itemName"
                            label="Item Name"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.itemName}
                            onChange={handleFormChange}
                        />

                        <TextField
                            margin="dense"
                            name="quantity"
                            label="Quantity"
                            type="number"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.quantity}
                            onChange={handleFormChange}
                            error={Number(dialogFormData.quantity) > Number(dialogFormData.quantity)}
                            helperText={
                                Number(dialogFormData.quantity) > Number(dialogFormData.quantity)
                                    ? `Quantity cannot exceed POQty (${dialogFormData.quantity})`
                                    : ''
                            }
                        />

                        <TextField
                            margin="dense"
                            name="unit"
                            label="Unit"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.unit}
                            onChange={handleFormChange}
                        />

                        <TextField
                            margin="dense"
                            name="recQauntity"
                            label="Received Quantity"
                            type="number"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.recQauntity}
                            onChange={handleFormChange}
                        />
                        <TextField
                            margin="dense"
                            name="batchNum"
                            label="BatchNum"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.batchNum}
                            onChange={handleFormChange}
                        />
                        <TextField
                            margin="dense"
                            name="expireDate"
                            label="Expire Date"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            fullWidth
                            variant="outlined"
                            value={dialogFormData.expireDate}
                            onChange={handleFormChange}
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={() => setDialogOpen(false)}
                        color="error"
                        variant="contained"
                        sx={{
                            fontWeight: 'bold', // Make text bold
                            textTransform: 'uppercase', // Uppercase text
                        }}
                    >
                        Close
                    </Button>
                    <Button
                        onClick={() => handleSave()}
                        color="success"
                        variant="contained"
                        sx={{
                            fontWeight: 'bold', // Make text bold
                            textTransform: 'uppercase', // Uppercase text
                        }}
                    >
                        Save
                    </Button>
                </DialogActions>
            </Dialog>



            <SpeedDialAction
                key="Edit"
                icon={<EditIcon />}
                tooltipTitle="Edit"
                onClick={(event) => {
                    event.stopPropagation(); // ป้องกันไม่ให้เกิด event คลิกที่แถว
                    handleEditIconClick(row); // ใช้ row จาก map function
                }}
            />

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={() => setSnackbarOpen(false)}
            >
                <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                action={
                    <IconButton size="small" aria-label="close" color="inherit" onClick={handleCloseSnackbar}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                }
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>

            {/* แสดงแจ้งเตือนการบันทึกข้อมูล PO */}
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <div>
                    <Button
                        variant="contained"
                        color="success"
                        startIcon={<SaveIcon />}
                        onClick={handleSaveClick}
                    >
                        SAVE
                    </Button>
                    <Snackbar
                        open={snackbarOpen}
                        autoHideDuration={6000}
                        onClose={handleSnackbarClose}
                    >
                        <CustomAlert
                            onClose={handleSnackbarClose}
                            severity={snackbarSeverity} // success or error
                            sx={{ width: '100%', display: 'flex', alignItems: 'center' }}
                            icon={snackbarSeverity === 'success' ? <CheckCircleIcon style={{ color: 'white' }} /> : <ErrorIcon style={{ color: 'white' }} />}
                        >
                            {snackbarMessage}
                        </CustomAlert>
                    </Snackbar>
                </div>
                <Modal
                    open={openScanModal}
                    onClose={handleClose}
                    aria-labelledby="modal-title"
                    aria-describedby="modal-description"
                >
                    <Box sx={{ ...modalStyle, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {/* <h2 id="modal-title" style={{ marginBottom: '16px', textAlign: 'center' }}>New Modal Title</h2> */}
                        <TextField fullWidth label="item" id="field1" />
                        <TextField fullWidth label="Description" id="field2" />
                        <TextField fullWidth label="Quantity" id="field3" />
                        <TextField fullWidth label="Batch No" id="field4" />
                        <TextField fullWidth label="Expire Date" id="field4" />
                        <TextField fullWidth label="PoNo" id="field4" />
                        <Button variant="contained" color="success" onClick={handleCloseScanModal} sx={{ mt: 2 }}>
                            SAVE
                        </Button>

                    </Box>
                </Modal>
            </Stack>
        </Box>
    );
}
