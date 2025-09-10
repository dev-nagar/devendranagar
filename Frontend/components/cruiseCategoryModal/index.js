<Popup
  open={isLanguageToggled}
  closeOnDocumentClick
  lockScroll
  closeOnEscape
  overlayStyle={{ background: "transparent" }}
  onClose={() => setIsLanguageToggled(false)}
  modal
>
  <div className="" style={{ overflow: "auto" }}>
    <h2 className="text-left" style={{ fontSize: "30px", textAlign: "left" }}>Category</h2>
    <div className="d-flex align-items-center">
      <img src="/assets/icons/map-image.png" style={{ width: "25px", height: "25px" }}></img>
      <p style={{ fontSize: "18px" }}>Around me</p>
    </div>

    <div className="popup-items" style={{}}>
      {visibleCategories.map((category) => (
        <div className="popup-item-card" key={category._id}>
          <img
            src={category.categoriesImage}
            alt={category.name}
            className="popup-item-image"
          />
          <div
            className=""
            style={{ padding: "10px", borderRadius: "25px" }}
          >
            <div className="">
              <h5>{category.name}</h5>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div
      className="col-xl-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-between align-items-cente"
      style={{ width: "100%" }}
    >
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={() => setIsLanguageToggled(false)}
        className="btn btn-brand-lg font-md-bold mt-30"
        style={{ padding: "0px 30px", fontSize: "20px", background: "#00C29B", width: "300px", margin: "0 auto" }}
      >
        Submit
      </Button>
      <button
        onClick={() => setShowAll(!showAll)}
        style={{
          fontSize: "20px",
          lineHeight: "100%",
          textDecoration: "underline",
          textDecorationStyle: "solid",
          border: "none",
          fontWeight: "600",
          background: "white",
          right: "0",
          marginRight: "20px",
        }}
      >
        {showAll ? "Show Less" : "See All"}
      </button>
    </div>
  </div>
</Popup>