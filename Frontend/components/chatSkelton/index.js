"use-client";
import React, { useState } from "react";
import { Container } from "@mui/material";
import PageHead from "@/components/layout/PageHead";

const ChatSkeleton = () => {
  const [isMobileView, setIsMobileView] = useState(false);

  // Check for mobile view on mount and resize
  React.useEffect(() => {
    const checkScreenSize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <>
      <PageHead headTitle={"Chat"} />
      <Container fluid className="container-main" sx={{ marginTop: "0px !important" }}>
        <div className="pt-100" style={{
          display: "flex",
          height: "calc(100vh - 150px)",
          backgroundColor: "#f0f2f5",
          flexDirection: isMobileView ? "column" : "row"
        }}>
          {/* Left sidebar - Chat list skeleton */}
          <div style={{
            width: isMobileView ? "100%" : "30%",
            borderRight: isMobileView ? "none" : "1px solid #e9edef",
            backgroundColor: "white",
            overflow: "hidden",
            display: isMobileView ? "none" : "block" // Hide chat list in mobile view by default
          }}>
            {/* Search bar skeleton */}
            <div style={{
              padding: "10px",
              backgroundColor: "#f0f2f5"
            }}>
              <div style={{
                height: "36px",
                backgroundColor: "#e9edef",
                borderRadius: "8px"
              }}></div>
            </div>
            
            {/* Chat list skeleton */}
            <div style={{ padding: "10px" }}>
              {[...Array(7)].map((_, index) => (
                <div key={index} style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px",
                  marginBottom: "8px",
                  borderRadius: "8px",
                  backgroundColor: index === 0 ? "#f0f2f5" : "transparent"
                }}>
                  <div style={{
                    width: "49px",
                    height: "49px",
                    borderRadius: "50%",
                    backgroundColor: "#e9edef",
                    marginRight: "15px"
                  }}></div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      width: "60%",
                      height: "16px",
                      backgroundColor: "#e9edef",
                      marginBottom: "6px",
                      borderRadius: "4px"
                    }}></div>
                    <div style={{
                      width: "80%",
                      height: "12px",
                      backgroundColor: "#e9edef",
                      borderRadius: "4px"
                    }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right side - Chat area skeleton */}
          <div style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#e5ddd5",
            backgroundImage: "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAABmJLR0QA/wD/AP+gvaeTAAAA+UlEQVQ4y+3UMUoDQRTG8Z8psJBUKTyAR7ATvIBgYyGkSGFjY2NnYWMn2Fh5AgsLwUJQEEGxECyEfRYvsszO7C6k8AAPwzDz5v3nzZsZ/rnGmMcYxzjHJa5wjRvc4h4PeMQTnvGCF7ziDW94xwcm+MAUU8wwxwILfGKJFVZYY4MtttjhF3vsccARJ5xxwQ9+8Yc//Kc2rHGHezzgEU94xgte8YYpZphjjgUWWGCJJZZYYYUV1lijRo0GDRq0aNGiQ4cOHXr06NGjR48ePXr06NGjR48ePXr06NGjR48ePXr06NGjR48ePXr06PEP6xq1SJw2Q0JdAAAAAElFTkSuQmCC')",
            position: "relative",
            display: isMobileView ? "flex" : "flex" // Always show chat area
          }}>
            {/* Mobile header - Back button and search */}
            {isMobileView && (
              <div style={{
                padding: "10px 16px",
                backgroundColor: "#f0f2f5",
                display: "flex",
                alignItems: "center",
                borderBottom: "1px solid #e9edef"
              }}>
                <div style={{
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#e9edef",
                  borderRadius: "4px",
                  marginRight: "15px"
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    height: "36px",
                    backgroundColor: "#e9edef",
                    borderRadius: "8px"
                  }}></div>
                </div>
              </div>
            )}

            {/* Chat header skeleton */}
            {!isMobileView && (
              <div style={{
                padding: "10px 16px",
                backgroundColor: "#f0f2f5",
                display: "flex",
                alignItems: "center",
                borderBottom: "1px solid #e9edef"
              }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#e9edef",
                  marginRight: "15px"
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    width: "120px",
                    height: "16px",
                    backgroundColor: "#e9edef",
                    borderRadius: "4px"
                  }}></div>
                </div>
                <div style={{
                  display: "flex",
                  gap: "20px"
                }}>
                  <div style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "#e9edef",
                    borderRadius: "50%"
                  }}></div>
                  <div style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "#e9edef",
                    borderRadius: "50%"
                  }}></div>
                  <div style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "#e9edef",
                    borderRadius: "50%"
                  }}></div>
                </div>
              </div>
            )}
            
            {/* Empty chat state for mobile */}
            {isMobileView && (
              <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px",
                textAlign: "center"
              }}>
                <div style={{
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  backgroundColor: "#e9edef",
                  marginBottom: "20px"
                }}></div>
                <div style={{
                  width: "60%",
                  height: "24px",
                  backgroundColor: "#e9edef",
                  marginBottom: "16px",
                  borderRadius: "4px"
                }}></div>
                <div style={{
                  width: "80%",
                  height: "16px",
                  backgroundColor: "#e9edef",
                  marginBottom: "8px",
                  borderRadius: "4px"
                }}></div>
                <div style={{
                  width: "70%",
                  height: "16px",
                  backgroundColor: "#e9edef",
                  borderRadius: "4px"
                }}></div>
              </div>
            )}

            {/* Desktop chat messages skeleton */}
            {!isMobileView && (
              <>
                <div style={{
                  flex: 1,
                  padding: "20px",
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column"
                }}>
                  {/* Incoming message skeleton */}
                  <div style={{
                    alignSelf: "flex-start",
                    maxWidth: "65%",
                    marginBottom: "16px"
                  }}>
                    <div style={{
                      backgroundColor: "white",
                      padding: "8px 12px",
                      borderRadius: "0px 8px 8px 8px",
                      marginBottom: "4px"
                    }}>
                      <div style={{
                        width: "180px",
                        height: "16px",
                        backgroundColor: "#e9edef",
                        marginBottom: "6px",
                        borderRadius: "4px"
                      }}></div>
                      <div style={{
                        width: "120px",
                        height: "16px",
                        backgroundColor: "#e9edef",
                        borderRadius: "4px"
                      }}></div>
                    </div>
                    <div style={{
                      width: "80px",
                      height: "12px",
                      backgroundColor: "#e9edef",
                      borderRadius: "4px"
                    }}></div>
                  </div>
                  
                  {/* Outgoing message skeleton */}
                  <div style={{
                    alignSelf: "flex-end",
                    maxWidth: "65%",
                    marginBottom: "16px"
                  }}>
                    <div style={{
                      backgroundColor: "#d9fdd3",
                      padding: "8px 12px",
                      borderRadius: "8px 0px 8px 8px",
                      marginBottom: "4px"
                    }}>
                      <div style={{
                        width: "150px",
                        height: "16px",
                        backgroundColor: "#e9edef",
                        borderRadius: "4px"
                      }}></div>
                    </div>
                    <div style={{
                      width: "80px",
                      height: "12px",
                      backgroundColor: "#e9edef",
                      borderRadius: "4px",
                      marginLeft: "auto"
                    }}></div>
                  </div>
                </div>
                
                {/* Message input skeleton */}
                <div style={{
                  padding: "10px 16px",
                  backgroundColor: "#f0f2f5",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}>
                  <div style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#e9edef",
                    borderRadius: "50%"
                  }}></div>
                  <div style={{
                    flex: 1,
                    height: "40px",
                    backgroundColor: "white",
                    borderRadius: "8px"
                  }}></div>
                  <div style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#e9edef",
                    borderRadius: "50%"
                  }}></div>
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
    </>
  );
};

export default ChatSkeleton;