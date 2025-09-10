import React, { useState, useRef, useEffect } from "react";
import { Button, Container, Card, Typography, Box } from "@mui/material";
import { useDispatch } from "react-redux";
import { addContactSupport, fetchContactSupport } from "@/store/contactSuport/action";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const styles = {
  formGroup: {
    marginBottom: "1.5rem",
    display: "flex",
    flexDirection: "column",
  },
  input: {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "10px",
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    fontSize: "16px",
    transition: "border-color 0.3s ease",
  },
  inputError: {
    border: "1px solid #ff0000",
  },
  errorMessage: {
    color: "#ff0000",
    fontSize: "0.875rem",
    marginTop: "0.25rem",
  },
  imageUpload: {
    marginBottom: "1.5rem",
    border: "2px dashed #00C29B",
    padding: "1.5rem",
    textAlign: "center",
    cursor: "pointer",
    borderRadius: "12px",
    backgroundColor: "#f9f9f9",
    transition: "background-color 0.3s ease",
  },
  imagePreview: {
    maxWidth: "100%",
    maxHeight: 150,
    marginBottom: "0.5rem",
    borderRadius: "8px",
  },
  label: {
    marginBottom: "0.5rem",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#333",
  },
  container: {
    maxWidth: "100%",
    // margin: "3rem auto",
    padding: "1rem",
    fontFamily: "Roboto, sans-serif",
  },
  card: {
    // maxWidth: "600px",
    margin: "0 auto",
    padding: "2rem",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.15)",
  },
};

const customDropdownStyles = {
  wrapper: {
    position: "relative",
    width: "100%",
  },
  input: {
    ...styles.input,
    cursor: "pointer",
  },
  list: {
    position: "absolute",
    width: "100%",
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    zIndex: 1000,
    maxHeight: "200px",
    overflowY: "auto",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    scrollbarWidth: "thin",
    scrollbarColor: "#00C29B transparent",

  },
  item: {
    padding: "0.75rem 1rem",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  itemHover: {
    backgroundColor: "#00C29B",
    color: "#fff",
  },
};

const ContactSupportPage = () => {
  const {t}=useTranslation();
  const [supportType, setSupportType] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [supportCategories, setSupportCategories] = useState([]);
  const [idValue, setIdValue] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setImage(URL.createObjectURL(file));
    setImageFile(file);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!supportType) newErrors.supportType = t("createTicket.supportTypeRequired");
    if (!title.trim()) newErrors.title = t("common.titleRequired");
    if (!description.trim()) newErrors.description = t("common.descriptionRequired");
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const indexValue = parseInt(supportType, 10) - 1;
    setIdValue(indexValue);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("ticket_category", idValue + 1);
    if (imageFile) {
      formData.append("image", imageFile || "");
    }

    dispatch(
      addContactSupport(formData, (response, error) => {
        if (response?.status === true) {
          toast.success(response?.message);
          setSupportType("");
          setTitle("");
          setDescription("");
          setImage(null);
          setImageFile(null);
          setErrors({});
        } else {
          toast.error(response?.message);
        }
      })
    );
  };
  useEffect(() => {
    setLoading(true);
    dispatch(
      fetchContactSupport((response, error) => {
        setLoading(false);
        if (response?.statusCode === 200) {
          setSupportCategories(response?.data);
        }
      })
    );
  }, [dispatch]);

  return (
    <>
     {/*   <Container fluid style={styles.container}>*/}
  
      <Card style={styles.card}>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <Typography
              fontWeight={500}
              sx={{ marginBottom: "0.5rem", fontSize: { md: "18px",sm:"18px", xs: "16px" } }}
            >
              {t("contactSupport.selectSupportType")}
            </Typography>
            <div
              style={customDropdownStyles.wrapper}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div style={{ ...customDropdownStyles.input, ...(errors.supportType ? styles.inputError : {}) }}>
                {supportCategories.find((c) => c.id === supportType)?.title || t("contactSupport.select")} 
              </div>
              {dropdownOpen && (
                <div style={customDropdownStyles.list}>
                  {supportCategories.map((category) => (
                    <Box
                      key={category.id}
                      style={customDropdownStyles.item}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#00C29B";
                        e.currentTarget.style.color = "#fff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#fff";
                        e.currentTarget.style.color = "#000";
                      }}
                      onClick={() => {
                        setSupportType(category.id);
                        setDropdownOpen(false);
                        setErrors((prev) => ({ ...prev, supportType: "" }));
                      }}

                    >
                      {category.title}
                    </Box>
                  ))}
                </div>
              )}
            </div>
            {errors.supportType && <span style={styles.errorMessage}>{errors.supportType}</span>}
            {dropdownOpen && (
              <div
                onClick={() => setDropdownOpen(false)}
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 999,
                  backgroundColor: "transparent",
                }}
              />
            )}
          </div>
          <div style={styles.formGroup}>
            <Typography
              fontWeight={500}
              sx={{ marginBottom: "0.5rem", fontSize: { md: "18px",sm:"18px", xs: "16px" } }}
            >
              {t("common.title")}
            </Typography>
            <input
              id="title"
              type="text"
              placeholder= {t("common.enterTitle")}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors((prev) => ({ ...prev, title: "" }));
              }}
              style={{ ...styles.input, ...(errors.title ? styles.inputError : {}) }}
            />
            {errors.title && <span style={styles.errorMessage}>{errors.title}</span>}
          </div>

          <div style={styles.formGroup}>
            <Typography fontWeight={500} sx={{ marginBottom: "0.5rem", fontSize: { md: "18px",sm:"18px", xs: "16px" } }} >
              {t("common.description")}
            </Typography>
            <textarea
              id="description"
              placeholder={t("common.enterDescription")}
              rows={5}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((prev) => ({ ...prev, description: "" }));
              }}
              style={{ ...styles.input, ...(errors.description ? styles.inputError : {}) }}
            />
            {errors.description && <span style={styles.errorMessage}>{errors.description}</span>}
          </div>

          <div style={styles.formGroup}>
            <Typography fontWeight={500} sx={{ marginBottom: "0.5rem", fontSize: { md: "18px",sm:"18px", xs: "16px" } }} >
              {t("ticketSupport.uploadImage")}
            </Typography>
            <div
              style={styles.imageUpload}
              onClick={() => fileInputRef.current.click()}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f0fff6")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f9f9f9")}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: "none" }}
              />
              {image ? (
                <img
                  src={image || "/assets/Images/dummy-image.png"}
                  alt="Preview"
                  style={styles.imagePreview}
                />
              ) : (
                <p style={styles.addImageText}> {t("ticketSupport.addImage")}</p>
              )}
            </div>
          </div>

          <div className="text-center">
            <Button
              type="submit"
              variant="contained"
              color="success"
              sx={{
                textTransform: "none",
                fontSize: { md: "18px",sm:"18px", xs: "16px" },
                borderRadius: "10px",
                backgroundColor: "#00C29B !important",
                color: "#ffffff",
                fontWeight: 600,
                width: "40%",
                height: "50px",
                boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
                "&:hover": {
                  backgroundColor: "#3ca76e !important",
                },
              }}
            >
              {t("buttons.submit")}
            </Button>
          </div>
        </form>
      </Card>
    {/* </Container> */}
    </>
  );
};

export default ContactSupportPage;
