import React, { useState } from "react";
import { Skeleton, Box, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

const SkeletonLoader = ({ count = 4 }) => {
  const {t}=useTranslation();
  const [showAll, setShowAll] = useState(false);

  const visibleCount = showAll ? count : Math.min(2, count);

  return (
    <Box>
      {[...Array(visibleCount)].map((_, index) => (
        <Box key={index} mb={2}>
          <Skeleton
            variant="rectangular"
            width="100%"
            height={150}
            sx={{ borderRadius: 2 }}
          />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </Box>
      ))}

      {count > 2 && (
        <Button
          onClick={() => setShowAll(!showAll)}
          variant="outlined"
          size="small"
        >
          {showAll ? t("singleCategory.showLess") : t("singleCategory.showMore")}
        </Button>
      )}
    </Box>
  );
};

export default SkeletonLoader;
