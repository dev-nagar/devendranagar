import { useState } from "react";
import {
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Typography,
  Container,
  Box,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Layout from "@/components/layout/Layout";

const SecureLoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <Layout>
        <Container maxWidth="md">
          <Box
            sx={{
              mt: 5,
              px: 3,
              maxWidth: "500px",
              margin: "0 auto",
              textAlign: "left",
            }}
          >
            <Typography variant="h4" gutterBottom>
              Secure login
            </Typography>

            <TextField
              fullWidth
              placeholder="Enter your email or username"
              variant="outlined"
              sx={{
                mt: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  height: "50px",
                  "& fieldset": { borderColor: "#00C29B" },
                  "&:hover fieldset": { borderColor: "#00C29B" },
                  "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                },
              }}
            />
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password securely"
              variant="outlined"
              sx={{
                mt: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  height: "50px",
                  "& fieldset": { borderColor: "#00C29B" },
                  "&:hover fieldset": { borderColor: "#00C29B" },
                  "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Typography
              sx={{
                mt: 1,
                textAlign: "right",
                color: "#00C29B",
                cursor: "pointer",
              }}
            >
              Forgot Password ?
            </Typography>

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                backgroundColor: "#00C29B",
                color: "white",
                borderRadius: "10px",
                height: "50px",
              }}
            >
              Log-in
            </Button>

            <Typography variant="h6" sx={{ mt: 4 }}>
              Two-Factor Authentication
            </Typography>

            <TextField
              fullWidth
              placeholder="Enter OTP"
              variant="outlined"
              sx={{
                mt: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  height: "50px",
                  "& fieldset": { borderColor: "#00C29B" },
                  "&:hover fieldset": { borderColor: "#00C29B" },
                  "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                },
              }}
            />
            <Button
              fullWidth
              variant="outlined"
              sx={{
                mt: 2,
                borderColor: "#00C29B",
                color: "#00C29B",
                borderRadius: "10px",
                height: "50px",
              }}
            >
              Verify OTP
            </Button>

            <Typography sx={{ mt: 2, textAlign: "center", color: "gray" }}>
              Didn’t receive the code?{" "}
              <span style={{ color: "#00C29B", cursor: "pointer" }}>
                Resend OTP
              </span>
            </Typography>
          </Box>
        </Container>
      </Layout>
    </>
  );
};

export default SecureLoginPage;
