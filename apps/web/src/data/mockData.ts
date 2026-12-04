export const BG_GREEN_ORGANIC =
  "https://lh3.googleusercontent.com/aida/ALJJyrB1KBfCP5TmGjCsQFTNi5qtzpcc2a0QPO3qOU-mYVa8rBdwVPmbcQl-jmDtPRXGFzEoVc-mNcJlC6aKsHxUO0Lx4DXJjwrRbVmPHL0MfliTXbFeKOLr4YsrIOAWvfRdS001GicFuSjJuGUgQ8e2uQxqperDGv6I7z2B9dbrfNnPkDoBicpKXHh8iTUSSsa78VVBoCP_i-51l4z5ibsZDtejj5-RhV_1XKp-e8MgMLBH3kG5F0xk8-YfJiud";

export const AVATARS = {
  avatar1:
    "https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q",
  avatar2:
    "https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc",
  avatar3:
    "https://lh3.googleusercontent.com/aida/ALJJyrC__-9YJfsbHHUAh33rnk8sIqc0CxxLIFsKsAAzdMR8iKjgw-zfX2pHb1xC66Tj4u14aP08gXe4DsANRy3XRbL-O0L153WB3Hxd8o4u005KNJxhfhoPuUesynO5CaWxkkk9xZlC5Hpph3v7zkcbZezXEQ0O9rAh5hK6oZhl6HFCErLH7Zcmt0Rm1yjM-QobDyqJRpGCWjKqT4v6GepH4pgJ9EnAGZEQuonig0d21XZXnnY",
  avatar4:
    "https://lh3.googleusercontent.com/aida/ALJJyrAmmgojAbZCMmi1osAq02rYDjsigBuILv0mqO-JQJohpGHqGoYe9v_uen86K13q-X4zwBaqpXs7qRBDeT804jQboDI3hXvSXNZ7Ppk_jNUtizzbXJtUck57Pvn9-vIsO10z5_Nsm7_yn-0g3jDoInFrmNwSuobrbycvmg8I0KR6TbTcdYLCacmbVsSG90GUh9lgYPK_pQ9KnyBW39fFHcFkVMZmh_y7ba77MhEB2Lk7i2y6",
};

export interface CollaborationRow {
  id: number;
  author: string;
  project: string;
  date: string;
  timeSpend: string;
  status: "Completed" | "Pending" | "In Progress";
}

export const COLLABORATION_ROWS: CollaborationRow[] = [
  {
    id: 1,
    author: "Chasity Lester",
    project: "Property Management",
    date: "23 Sep, 2025",
    timeSpend: "35 minute",
    status: "Completed",
  },
  {
    id: 2,
    author: "Virgie Miller",
    project: "NextGen Education",
    date: "16 Sep, 2025",
    timeSpend: "20 minute",
    status: "Pending",
  },
  {
    id: 3,
    author: "Ruben Williams",
    project: "Intelligent Retail",
    date: "01 Oct, 2025",
    timeSpend: "22 minute",
    status: "In Progress",
  },
];
