import { useEffect, useRef, useState } from "react"; // Import useState for state management

import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { RxCross2 } from "react-icons/rx";
import { GrSubtract } from "react-icons/gr";
import { useRouter } from "next/router";
import QRCode from "qrcode";
import Link from "next/link";
import { Button } from "@mui/material";

const QRCodeGenerator = () => {
  const router = useRouter();
  const [text, setText] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  const generateQRCode = async () => {
    try {
      const url = await QRCode.toDataURL(text);
      setQrCodeUrl(url);
    } catch (error) {
    }
  };

  return (
    <>
      <Head></Head>
      <Layout>
        <div className="text-center mt-50">
          <h5>
            Scan the QR Code to
            <br />
          </h5>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to generate QR code"
          />
          <button onClick={generateQRCode}>Generate QR Code</button>
          {qrCodeUrl && (
            <div>
              <h5>order and pay</h5>
              <img src={qrCodeUrl} alt="QR Code" />
            </div>
          )}
        </div>
        <div className="row align-items-center">
          <div
            className="form-group text-center"
            style={{ marginTop: "100px" }}
          >
            <Link
              className="d-inline-block align-middle color-white ml-3"
              href="#"
            >
              <Button
                variant="contained"
                color="primary"
                fullWidth
                type="submit"
                className="btn btn-brand-lg font-md-bold"
                style={{ padding: "14px 20px" }}
              >
                Continue
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default QRCodeGenerator;
