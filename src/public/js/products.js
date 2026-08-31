console.log("Products frontend javascript file");

$(function () {
  $(".product-collection").on("change", () => {
    const selectedValue = $(".product-collection").val();

    if (selectedValue === "OTHER") {
      $("#product-collection").hide();
      $("#product-volume").show();
    } else {
      $("#product-volume").hide();
      $("#product-collection").show();
    }
  });

  $("#process-btn").on("click", () => {
    $(".dish-container").slideToggle(500);

    $("#process-btn").css("display", "none");
  });

  $("#cancel-btn").on("click", () => {
    $(".dish-container").slideToggle(100);
    $("#process-btn").css("display", "flex");
  });

  // === for update
  $(".product-collection-update").on("change", () => {
    const selectedValue = $(".product-collection-update").val();

    if (selectedValue === "OTHER") {
      $("#product-collection-update").hide();
      $("#product-volume-update").show();
    } else {
      $("#product-volume-update").hide();
      $("#product-collection-update").show();
    }
  });

  $(".update-product-btn").on("click", async function () {
    // Don't allow another product to be selected
    if ($(".dish-container-update").is(":visible")) {
      return;
    }

    const id = $(this).data("id");

    console.log("Clicked product ID:", id);

    $(".dish-container-update").slideDown(500);

    $(this).css("display", "none");

    $("#process-btn").css("display", "none");
    $(".dish-container").css("display", "none");
    // ---
    try {
      const response = await axios.get(`/admin/product/${id}`);
      console.log("Product response:", response);

      const product = response.data.data;
      console.log("Selected product:", product);

      $(".product-name-update").val(product.productName);
      $(".product-left-count-update").val(product.productLeftCount);
      $(".product-price-update").val(product.productPrice);
      $(".product-amount-update").val(product.productAmount);
      $(".product-collection-update").val(product.productCollection);
      $(".product-size-update").val(product.productUnit);
      $(".product-volume-update").val(product.productVolume);
      $(".product-desc-update").val(product.productDesc);
      // =========================
      // PRODUCT IMAGES
      // =========================

      // First reset all 5 image boxes
      for (let i = 1; i <= 5; i++) {
        $(`#image-section-update-${i}`).attr("src", "/img/upload.svg");
      }

      // Then render the selected product images
      if (product.productImages) {
        product.productImages.forEach((image, index) => {
          if (index < 5) {
            $(`#image-section-update-${index + 1}`).attr("src", `/${image}`);
          }
        });
      }

      // =========================
      // UPDATE URL
      // =========================

      // Set the POST URL for this specific product
      $(".dish-container-update").attr("action", `/admin/product/${id}`);

      console.log(
        "UPDATE FORM ACTION:",
        $(".dish-container-update").attr("action"),
      );
    } catch (err) {
      console.log(
        "UPDATE FORM ACTION:",
        $(".dish-container-update").attr("action"),
      );
    }
  });

  $("#cancel-btn-update").on("click", () => {
    $(".dish-container-update").slideUp(100);

    $("#process-btn").css("display", "flex");

    $(".update-product-btn").css("display", "flex");
  });
  // =========================
  // UPDATE PRODUCT SUBMIT
  // =========================
  $(".dish-container-update").on("submit", async function (e) {
    e.preventDefault();

    const form = this;
    const action = $(form).attr("action");

    console.log("UPDATE SUBMIT ACTION:", action);

    const formData = new FormData(form);

    try {
      const response = await axios.post(action, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("UPDATE RESPONSE:", response);

      if (response.data?.data) {
        alert("Product updated successfully!");
        location.reload();
      }
    } catch (err) {
      console.log("UPDATE ERROR:", err);
      alert("Product update failed!");
    }
  });

  //   statusni ozgartishish mantigi
  $(".new-product-status").on("change", async function (e) {
    const id = e.target.id,
      productStatus = $(`#${id}.new-product-status`).val();

    try {
      const response = await axios.post(`/admin/product/${id}`, {
        productStatus: productStatus,
      });
      // bu yerda axios bizning backendga malmotni yuborin kutib kelgan malumotni  =>
      //  res.status(HttpCode.OK).json({ data: result }); yani response olayapmiz controllerdan va uning data nomi ostida malumotni(result degan ekanmiz) olayapmiz
      //   date =>> data ga alishtirding hato qilganingni esla
      console.log("response:", response);
      const result = response.data;
      if (result.data) {
        $(".new-product-status").blur();
      } else alert("Product update failed =>>!");
    } catch (err) {
      console.log(err);
      alert("Product update failed!");
    }
  });
});

function validateForm() {
  const productName = $(".product-name").val(),
    productPrice = $(".product-price").val(),
    productLeftCount = $(".product-left-count").val(),
    productCollection = $(".product-collection").val(),
    productDesc = $(".product-desc").val(),
    productStatus = $(".product-status").val();

  if (
    productName === "" ||
    productPrice === "" ||
    productLeftCount === "" ||
    productCollection === "" ||
    productDesc === "" ||
    productStatus === ""
  ) {
    alert("Please insert all details!");
    return false;
  } else return true;
}

function previewFileHandler(input, order) {
  const imgClassName = input.className;

  const file = $(`.${imgClassName}`).get(0).files[0],
    fileType = file["type"],
    validImageType = ["image/jpg", "image/jpeg", "image/png", "image/webp"];

  if (!validImageType.includes(fileType)) {
    alert("Please insert only jpg, jpeg, webp and png");
  } else {
    if (file) {
      const reader = new FileReader();
      reader.onload = function () {
        $(`#image-section-${order}`).attr("src", reader.result);
      };
      reader.readAsDataURL(file);
    }
  }
}

// ===

function previewFileHandlerUpdate(input, order) {
  const file = input.files[0];

  if (!file) return;

  const validImageType = ["image/jpg", "image/jpeg", "image/png", "image/webp"];

  if (!validImageType.includes(file.type)) {
    alert("Please insert only jpg, jpeg, png, webp");
    input.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    $(`#image-section-update-${order}`).attr("src", reader.result);
  };

  reader.readAsDataURL(file);
}
