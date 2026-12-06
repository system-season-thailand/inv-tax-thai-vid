/* Page Load Header Fade Animation */
setTimeout(function () {
    document.getElementById('body').style.opacity = "1";
}, 100);














/* Code to reload the sounds to make sure there is no latency */
let clickSoundEffect = new Audio('click.ogg');
clickSoundEffect.preload = 'auto';

let successSoundEffect = new Audio('success.ogg');
successSoundEffect.preload = 'auto';

let errorSoundEffect = new Audio('error.ogg');
errorSoundEffect.preload = 'auto';

let isSoundEffectCooldown = false; // Flag to manage cooldown

function playSoundEffect(soundName) {

    if (isSoundEffectCooldown) return; // If in cooldown, do nothing

    isSoundEffectCooldown = true; // Set cooldown
    setTimeout(() => {
        isSoundEffectCooldown = false; // Reset cooldown after 150 milliseconds
    }, 150);



    let soundEffect;

    if (soundName === 'click') {
        soundEffect = clickSoundEffect;
    } else if (soundName === 'success') {
        soundEffect = successSoundEffect;
    } else if (soundName === 'error') {
        soundEffect = errorSoundEffect;
    }

    if (soundEffect) {
        soundEffect.currentTime = 0; // Ensure the audio plays from the start
        soundEffect.play();
    }
}























/* Function to open choosing pdf file name box */
function openPdfDownloadBox() {
    // Check if overlay already exists
    if (document.querySelector('.black_overlay')) {
        return; // Prevent the function from running if overlay is still present
    }

    // Get the name pdf file box
    let namePdfBoxDiv = document.getElementById('name_pdf_file_div');

    // Create overlay layer
    let overlayLayer = document.createElement('div');
    overlayLayer.className = 'black_overlay';
    document.body.appendChild(overlayLayer);

    // Show overlay layer with smooth opacity transition
    setTimeout(() => {
        overlayLayer.style.opacity = '1'; // Delayed opacity transition for smooth appearance
        // Slide to the center of the screen
        namePdfBoxDiv.style.transform = 'translate(-50%, -50%)';
    }, 100);








    if (new_or_imported_inv_company_variable !== 'new_invoice_company') {
        // Collect all inv_tax_number_p_class elements and join their innerText
        const invNumberElements = document.querySelectorAll('.inv_tax_number_p_class');
        const allInvNumbersArr = Array.from(invNumberElements).map(el => el.innerText.trim()).filter(Boolean);
        const allInvNumber = allInvNumbersArr.join(', ');


        let pdfName = '';

        // Get the guest/company value, excluding the "GUEST BY:" label.
        const guestName = document.querySelector('.invoice_company_guest_value_span_class')?.innerText.trim() || 'VID TRAVEL';
        const revisionNumber = document.getElementById('current_used_rev_number_p_id').innerText.trim();


        if (revisionNumber !== '') {
            // Build PDF name
            pdfName = `Inv Tax ${guestName}${revisionNumber} Thailand For Inv ${allInvNumber}`;

        } else {
            // Build PDF name
            pdfName = `Inv Tax ${guestName} Thailand For Inv ${allInvNumber}`;
        }

        // Set file name
        document.getElementById('pdf_file_name_input_id').value = pdfName;
    }






    /* Function to hide the name pdf file box */
    overlayLayer.onclick = function () {
        // Hide edit/delete options div
        namePdfBoxDiv.style.transform = 'translate(-50%, -100vh)';

        // Hide overlay layer with opacity transition
        overlayLayer.style.opacity = '0';

        // Remove overlay and edit/delete div from DOM after transition
        setTimeout(() => {
            document.body.removeChild(overlayLayer);
            // Now that the overlay is removed, allow the function to be triggered again
        }, 300); // Match transition duration in CSS
    };
}
























/* The floating options menu that is open at the moment, no menu is open when it is null */
let activeMenu = null;


/* Function to duplicate the clicked row */
function setupDuplicateOptions(targetClass, parentClass) {
    // Create the floating options menu
    const optionsMenu = document.createElement("div");
    optionsMenu.style.position = "absolute";
    optionsMenu.style.display = "none"; // Hide by default
    optionsMenu.style.zIndex = "1000";
    optionsMenu.style.background = "#fff";
    optionsMenu.style.border = "1px solid #ccc";
    optionsMenu.style.padding = "10px";
    optionsMenu.style.borderRadius = "5px";
    optionsMenu.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
    optionsMenu.style.flexDirection = "row"; // Explicitly set row layout
    optionsMenu.style.gap = "10px"; // Add spacing between options
    optionsMenu.style.alignItems = "center"; // Align items vertically in the center

    const copyUpOption = document.createElement("div");
    copyUpOption.innerText = "Copy Up";
    copyUpOption.style.cursor = "pointer";
    copyUpOption.style.padding = "8px 10px";
    copyUpOption.style.textAlign = "center";
    copyUpOption.style.borderBottom = "1px solid #eee";
    copyUpOption.style.fontSize = "1.2rem";
    copyUpOption.style.color = "#ffffff";
    copyUpOption.style.backgroundColor = "darkblue";
    copyUpOption.style.borderRadius = "3px";
    copyUpOption.style.whiteSpace = "nowrap"; // Prevent text from wrapping
    copyUpOption.style.display = "inline-flex"; // Ensure options behave as inline-flex
    copyUpOption.style.margin = "0 5px"; // Add small margin on left and right

    const copyDownOption = document.createElement("div");
    copyDownOption.innerText = "Copy Down";
    copyDownOption.style.cursor = "pointer";
    copyDownOption.style.padding = "8px 10px";
    copyDownOption.style.textAlign = "center";
    copyDownOption.style.fontSize = "1.2rem";
    copyDownOption.style.color = "#ffffff";
    copyDownOption.style.backgroundColor = "darkgreen";
    copyDownOption.style.borderRadius = "3px";
    copyDownOption.style.whiteSpace = "nowrap"; // Prevent text from wrapping
    copyDownOption.style.display = "inline-flex"; // Ensure options behave as inline-flex
    copyDownOption.style.margin = "0 5px"; // Add small margin on left and right

    const deleteDivOption = document.createElement("div");
    deleteDivOption.innerText = "Delete";
    deleteDivOption.style.cursor = "pointer";
    deleteDivOption.style.padding = "8px 10px";
    deleteDivOption.style.textAlign = "center";
    deleteDivOption.style.fontSize = "1.2rem";
    deleteDivOption.style.color = "#ffffff";
    deleteDivOption.style.backgroundColor = "darkred"; // Use red for delete
    deleteDivOption.style.borderRadius = "3px";
    deleteDivOption.style.whiteSpace = "nowrap";
    deleteDivOption.style.display = "inline-flex";
    deleteDivOption.style.margin = "0 5px";

    optionsMenu.appendChild(copyUpOption);
    optionsMenu.appendChild(copyDownOption);
    optionsMenu.appendChild(deleteDivOption);
    document.body.appendChild(optionsMenu);




    /* The bottom row splits the payment instead of copying rows, so it gets its own menu */
    const paymentOptionsMenu = document.createElement("div");
    paymentOptionsMenu.style.cssText = optionsMenu.style.cssText;

    const paymentOptionsList = [
        { label: "TOTAL", layout: "total", background: "darkblue" },
        { label: "1 Part Payment", layout: "one_part", background: "darkgreen" },
        { label: "2 Part Payment", layout: "two_parts", background: "darkgoldenrod" },
        { label: "3 Part Payment", layout: "three_parts", background: "darkmagenta" },
        { label: "Delete", deletesRow: true, background: "darkred" }
    ];

    paymentOptionsList.forEach(paymentOption => {
        const paymentOptionDiv = document.createElement("div");
        paymentOptionDiv.innerText = paymentOption.label;
        paymentOptionDiv.style.cursor = "pointer";
        paymentOptionDiv.style.padding = "8px 10px";
        paymentOptionDiv.style.textAlign = "center";
        paymentOptionDiv.style.fontSize = "1.2rem";
        paymentOptionDiv.style.color = "#ffffff";
        paymentOptionDiv.style.backgroundColor = paymentOption.background;
        paymentOptionDiv.style.borderRadius = "3px";
        paymentOptionDiv.style.whiteSpace = "nowrap";
        paymentOptionDiv.style.display = "inline-flex";
        paymentOptionDiv.style.margin = "0 5px";

        paymentOptionDiv.addEventListener("click", () => {
            // Play a sound effect
            playSoundEffect('click');

            paymentOptionsMenu.style.display = "none";
            activeMenu = null;

            /* The delete option drops the clicked row, the other options rebuild the bottom rows */
            if (paymentOption.deletesRow) {
                const clickedPaymentRow = currentElement && currentElement.closest('.last_invoice_company_row_div_class');
                if (clickedPaymentRow) clickedPaymentRow.remove();

                /* The total follows whatever parts of the payment are left */
                if (typeof updateAutomaticTotalPrice === 'function') updateAutomaticTotalPrice();
            } else {
                applyInvTaxPaymentLayout(paymentOption.layout);
            }
        });

        paymentOptionsMenu.appendChild(paymentOptionDiv);
    });

    document.body.appendChild(paymentOptionsMenu);




    let currentElement = null;

    document.querySelectorAll(`.${targetClass}`).forEach(element => {
        element.addEventListener("click", (e) => {
            if (activeMenu) activeMenu.style.display = "none";

            currentElement = e.target;

            /* The bottom row offers the payment options, every other row offers copy and delete */
            const menuToOpen = currentElement.closest('.last_invoice_company_row_div_class')
                ? paymentOptionsMenu
                : optionsMenu;

            const rect = currentElement.getBoundingClientRect();
            menuToOpen.style.left = `${rect.left}px`;
            menuToOpen.style.top = `${rect.bottom + window.scrollY}px`;

            menuToOpen.style.display = "block";
            activeMenu = menuToOpen;

            e.stopPropagation();
        });
    });

    document.addEventListener("click", (e) => {
        if (!optionsMenu.contains(e.target) && !paymentOptionsMenu.contains(e.target) && !e.target.classList.contains(targetClass)) {
            optionsMenu.style.display = "none";
            paymentOptionsMenu.style.display = "none";
            activeMenu = null;
        }
    });

    copyUpOption.addEventListener("click", () => {
        if (currentElement) {
            const parentDiv = currentElement.closest(`.${parentClass}`);
            if (parentDiv) {
                const clone = parentDiv.cloneNode(true);
                parentDiv.parentNode.insertBefore(clone, parentDiv);
            }
            optionsMenu.style.display = "none";
            activeMenu = null;

            /* Call a function to make all elements editable */
            makeDivContentEditable();



            // Call the function to apply the duplicate elements functionality
            setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");



            // Attach event listeners to all editable number elements
            attachInvNumberFormattingAndCalculation();

            // Initial calculation
            updateAutomaticTotalPrice();

            // Optionally, re-apply editable and floating options functionality if needed
            if (typeof makeDivContentEditable === 'function') makeDivContentEditable();
            if (typeof setupDuplicateOptions === 'function') setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");

            // Setup drag and drop functionality
            setupDragAndDrop();
        }
    });

    copyDownOption.addEventListener("click", () => {
        if (currentElement) {
            const parentDiv = currentElement.closest(`.${parentClass}`);
            if (parentDiv) {
                const clone = parentDiv.cloneNode(true);
                parentDiv.parentNode.insertBefore(clone, parentDiv.nextSibling);
            }
            optionsMenu.style.display = "none";
            activeMenu = null;

            /* Call a function to make all elements editable */
            makeDivContentEditable();


            // Call the function to apply the duplicate elements functionality
            setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");


            // Attach event listeners to all editable number elements
            attachInvNumberFormattingAndCalculation();

            // Initial calculation
            updateAutomaticTotalPrice();

            // Optionally, re-apply editable and floating options functionality if needed
            if (typeof makeDivContentEditable === 'function') makeDivContentEditable();
            if (typeof setupDuplicateOptions === 'function') setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");

            // Setup drag and drop functionality
            setupDragAndDrop();
        }
    });




    deleteDivOption.addEventListener("click", () => {
        if (currentElement) {
            const parentDiv = currentElement.closest(`.${parentClass}`); // Find the parent div
            if (parentDiv) {
                parentDiv.remove(); // Remove it from the DOM

                optionsMenu.style.display = "none";
                activeMenu = null;


                /* Call a function to make all elements editable */
                makeDivContentEditable();

                // Call the function to apply the duplicate elements functionality
                setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");
            }
        }
    });
}




/* The gap between the "SAR" and the price of a bottom row */
const INV_TAX_PRICE_SPACING = '&nbsp;'.repeat(24);


/* The wording of the rows added on top of the total row, one entry for every payment option */
const invTaxPaymentLayouts = {
    total: [],
    one_part: ["PART OF THE PAYMENT"],
    two_parts: ["FIRST PART OF THE PAYMENT", "SECOND PART OF THE PAYMENT"],
    three_parts: ["FIRST PART OF THE PAYMENT", "SECOND PART OF THE PAYMENT", "THIRD PART OF THE PAYMENT"]
};


/* Build one bottom row, the price is either the automatic total or a red "Price" to fill by hand */
function buildInvTaxPaymentRowHTML(labelText, isTotalRow) {
    /* Only the total row carries the id, that is where the automatic total is written */
    const priceDivId = isTotalRow ? ' id="inv_tax_total_price_div_id"' : '';

    const priceParagraph = isTotalRow
        ? `<p style="padding: 5px 0">SAR${INV_TAX_PRICE_SPACING}<span id="aotumaticTotalPriceSpan">0</span></p>`
        : `<p class="inv_tax_part_payment_price_p_class red_text_color_class" style="padding: 5px 0">SAR${INV_TAX_PRICE_SPACING}Price</p>`;

    return `
        <div class="invoice_company_row_div_class last_invoice_company_row_div_class">
            <div>
                <p class="duplicate_this_element_class">${labelText}</p>
            </div>
            <div${priceDivId} style="border-right: 0.5px solid black;">
                ${priceParagraph}
            </div>
        </div>
    `;
}


/* Rebuild the bottom of the table with the chosen payment option */
function applyInvTaxPaymentLayout(layoutName) {
    const mainTableDiv = document.getElementById('invoice_company_main_table_div_id');
    if (!mainTableDiv) return;

    const currentPaymentRows = mainTableDiv.querySelectorAll('.last_invoice_company_row_div_class');
    if (currentPaymentRows.length === 0) return;

    const partLabels = invTaxPaymentLayouts[layoutName] || invTaxPaymentLayouts.total;

    /* The parts of the payment sit on top, the total row always stays the last one */
    const paymentRowsHTML = partLabels
        .map(labelText => buildInvTaxPaymentRowHTML(labelText, false))
        .join('') + buildInvTaxPaymentRowHTML("TOTAL", true);

    /* The new rows take the place of the old ones, then the old ones leave the table */
    currentPaymentRows[0].insertAdjacentHTML('beforebegin', paymentRowsHTML);
    currentPaymentRows.forEach(paymentRow => paymentRow.remove());

    /* The rebuilt rows need the same editing, menu and drag behaviour as the rest of the table */
    if (typeof makeDivContentEditable === 'function') makeDivContentEditable();
    if (typeof setupDuplicateOptions === 'function') setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");
    if (typeof setupDragAndDrop === 'function') setupDragAndDrop();

    /* The rebuilt total row starts at zero, so its automatic number is written again */
    if (typeof updateAutomaticTotalPrice === 'function') updateAutomaticTotalPrice();
}


/* Every paragraph whose amount is typed by hand: the price of a part payment row, the total
   row and the amount of an invoice row */
const INV_TAX_TYPED_PRICE_SELECTOR = '.inv_tax_part_payment_price_p_class, .inv_rest_payment_or_deposit_number_p_class, #inv_tax_total_price_div_id p';


/* How a typed amount is written back: what comes in front of it, what stands in for it while
   it holds no digits, and the span it lives in when it is the automatic total */
function getInvTaxTypedPriceShape(priceParagraph) {
    if (priceParagraph.classList.contains('inv_tax_part_payment_price_p_class')) {
        return { prefix: `SAR${INV_TAX_PRICE_SPACING}`, placeholder: 'Price', spanId: '', allowsMinus: false };
    }

    /* The total keeps its span, that is where the automatic number is written */
    if (priceParagraph.closest('#inv_tax_total_price_div_id')) {
        return { prefix: `SAR${INV_TAX_PRICE_SPACING}`, placeholder: '000', spanId: 'aotumaticTotalPriceSpan', allowsMinus: false };
    }

    /* The amount of an invoice row, which is nothing but the number itself and can be taken
       off the total instead of added to it ("-300") */
    return { prefix: '', placeholder: '000', spanId: '', allowsMinus: true };
}


/* Writes a typed amount back with its thousands separators ("12500" -> "12,500"). Everything
   that is not a digit is dropped, so whatever stands in front of the amount is written again,
   and the red placeholder comes back once every digit is gone.

   Rewriting the text moves the caret, so the digits in front of it are counted first and it is
   put back after the same ones */
function formatInvTaxTypedPrice(priceParagraph) {
    const { prefix, placeholder, spanId, allowsMinus } = getInvTaxTypedPriceShape(priceParagraph);

    const selection = window.getSelection();
    const caretIsInside = selection && selection.rangeCount > 0 && priceParagraph.contains(selection.anchorNode);

    let digitsBeforeCaret = 0;
    if (caretIsInside) {
        const textBeforeCaret = document.createRange();
        textBeforeCaret.selectNodeContents(priceParagraph);
        textBeforeCaret.setEnd(selection.anchorNode, selection.anchorOffset);
        digitsBeforeCaret = textBeforeCaret.toString().replace(/\D/g, '').length;
    }

    const typedText = priceParagraph.textContent;

    /* An amount that is taken off the total is negative as soon as it was given a minus */
    const minusSign = allowsMinus && typedText.includes('-') ? '-' : '';

    /* A leading zero is dropped, but a lone "0" is left alone so it can still be typed */
    const digits = typedText.replace(/\D/g, '').replace(/^0+(?=\d)/, '');

    /* Grouped without Number(), so a very long price keeps every digit it was given */
    const formattedPrice = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    /* The minus stands on its own while there is no digit behind it yet, so it can be typed first */
    const priceText = formattedPrice ? `${minusSign}${formattedPrice}` : (minusSign || placeholder);

    const priceHTML = spanId ? `${prefix}<span id="${spanId}">${priceText}</span>` : `${prefix}${priceText}`;
    if (priceParagraph.innerHTML === priceHTML) return;

    priceParagraph.innerHTML = priceHTML;
    priceParagraph.style.color = formattedPrice ? 'black' : '';

    if (!caretIsInside) return;

    /* The amount is the last text of the paragraph, inside the total span when there is one */
    const priceTextNode = spanId ? priceParagraph.lastChild.firstChild : priceParagraph.firstChild;
    if (!priceTextNode) return;

    /* The caret starts in front of the first digit, behind the minus when there is one, and
       walks past the digits it was after. With no digits left it waits behind the placeholder
       instead, so the next ones typed land after it and not in front of the "000" */
    let caretOffset = formattedPrice ? priceTextNode.length - formattedPrice.length : priceTextNode.length;
    let seenDigits = 0;

    for (let index = 0; index < priceTextNode.length && seenDigits < digitsBeforeCaret; index++) {
        if (priceTextNode.data[index] >= '0' && priceTextNode.data[index] <= '9') {
            seenDigits++;
            caretOffset = index + 1;
        }
    }

    const caretRange = document.createRange();
    caretRange.setStart(priceTextNode, caretOffset);
    caretRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(caretRange);
}


/* The amount that is being typed in is left alone, rewriting it would move the caret.
   document.activeElement is asked as well, ":focus" only matches while the window has focus */
function isInvTaxAmountBeingEdited(amountElement) {
    return amountElement === document.activeElement || amountElement.matches(':focus');
}


/* Every typed amount is formatted while it is being written, the rows that are built later on
   and the ones an imported invoice brings back included */
document.addEventListener('input', (e) => {
    const priceParagraph = e.target.closest && e.target.closest(INV_TAX_TYPED_PRICE_SELECTOR);
    if (!priceParagraph) return;

    formatInvTaxTypedPrice(priceParagraph);

    /* Keep the automatic total in sync for every editable amount, including rows restored
       from a saved invoice after this script has already loaded. */
    if (priceParagraph.classList.contains('inv_tax_part_payment_price_p_class') ||
        priceParagraph.classList.contains('inv_rest_payment_or_deposit_number_p_class')) {
        updateAutomaticTotalPrice();
    }
});

























// Praper the overlay layer variable
let overlayLayer = null;

// Function to show the overlay
function showOverlay(clickedInputDropdownIdName) {

    // Disable scrolling
    document.documentElement.style.overflow = 'hidden';


    let clickedInputDropdown = document.getElementById(clickedInputDropdownIdName);

    clickedInputDropdown.classList.add('show'); // Show the clicked input dropdown
    clickedInputDropdown.style.transition = 'transform 0.2s ease-in-out'; // Ensure transform transition is smooth


    // Reset selection order when opening dropdown
    if (clickedInputDropdownIdName === 'import_supabase_inv_comp_indo_data_names_dropdown') {
        resetInvCompIndoImportSelection();
        highlightExistingInvCompIndoInvoices();
    }


    overlayLayer = document.createElement('div'); // Create a new overlay element
    overlayLayer.className = 'black_overlay'; // Set the class name for styling
    overlayLayer.onclick = hideOverlay; // Set the click event listener to hide the overlay when clicked outside
    document.body.appendChild(overlayLayer); // Append overlay to the document body

    setTimeout(() => {
        overlayLayer.style.opacity = '1'; // Delayed opacity transition for smooth appearance
    }, 50);
}

// Function to hide the overlay and any visible dropdown
function hideOverlay() {

    // Re-enable scrolling
    document.documentElement.style.overflow = 'auto';


    // Check if any dropdown with the class name 'searchable_names_dropdown_class' is visible and hide it
    let visibleDropdown_1 = document.querySelector('.searchable_names_dropdown_class.show');
    if (visibleDropdown_1) {
        visibleDropdown_1.classList.remove('show'); // Remove 'show' class to hide dropdown

        // Closing the invoice-company importer cancels its pending selection.
        if (visibleDropdown_1.id === 'import_supabase_inv_comp_indo_data_names_dropdown') {
            resetInvCompIndoImportSelection();
        }
    }


    // Reset all 'searchable_names_dropdown_class' elements back to their default styling
    let dropdownDivElements = document.querySelectorAll('.searchable_names_dropdown_class');
    dropdownDivElements.forEach(dropdown => {
        dropdown.style.maxHeight = ''; // Reset maxHeight to default
        dropdown.style.minHeight = ''; // Reset minHeight to default
        dropdown.style.transition = ''; // Reset transition to default
    });

    // Hide the overlay if it exists
    if (overlayLayer) {
        overlayLayer.style.opacity = '0'; // Set opacity to 0 for smooth disappearance

        setTimeout(() => {
            if (overlayLayer) {
                document.body.removeChild(overlayLayer); // Remove overlay from DOM
                overlayLayer = null; // Reset overlay variable
            }
        }, 200); // Assuming 200ms is the duration of your opacity transition
    }
}











// Select all elements with the class 'search_bar_input_class'
let searchBarInputElements = document.querySelectorAll('.search_bar_input_class');

// Add event listeners to each search bar input element
searchBarInputElements.forEach(input => {

    // Add a click event listener to the input element
    input.addEventListener('click', () => {
        // Find the closest parent element with the class 'searchable_names_dropdown_class'
        let dropdownDiv = input.closest('.searchable_names_dropdown_class');

        // Set a smooth transition for the height property
        dropdownDiv.style.transition = 'height 0.1s ease-in-out';

        // Set the height of the dropdown div to 70vh when the search bar is clicked
        dropdownDiv.style.maxHeight = '70vh';
        dropdownDiv.style.minHeight = '70vh';
    });

    // Add an input event listener to the input element
    input.addEventListener('input', () => {
        // Get the trimmed and lowercased value of the input element
        let filter = input.value.trim().toLowerCase();

        // Split the input value into words for better matching
        let filterWords = filter.split(/\s+/); // Split by any whitespace

        // Find the closest parent element with the class 'searchable_names_dropdown_class'
        let dropdownDiv = input.closest('.searchable_names_dropdown_class');

        // Select all <h3> elements within the same dropdown div
        let options = dropdownDiv.querySelectorAll('h3');

        // Function to count occurrences of a word in a string
        let countOccurrences = (text, word) => {
            return text.split(word).length - 1;
        };

        // Initialize a counter for the number of visible options
        let visibleCount = 0;

        // Loop through each option in the dropdown
        options.forEach(option => {
            // Get the trimmed and lowercased text content of the option
            let optionText = option.textContent.trim().toLowerCase();

            // Check if all filter words are present in the option text with the same or more occurrences
            let matches = filterWords.every(word => {
                // Count occurrences of the word in the input and in the option text
                let inputWordCount = countOccurrences(filter, word);
                let optionWordCount = countOccurrences(optionText, word);

                // The word in the option text must appear at least as many times as in the input
                return optionWordCount >= inputWordCount;
            });

            // If the filter is empty and less than 6 options are visible, show the option
            if (filter === '' && visibleCount < 6) {
                option.style.display = 'block'; // Display the option
                visibleCount++; // Increment the visible options count
            }
            // If the option text includes all words from the filter with the correct occurrence count, show the option
            else if (matches) {
                option.style.display = 'block'; // Display the option
            }
            // Otherwise, hide the option
            else {
                option.style.display = 'none'; // Hide the option
            }
        });
    });
});







/* Event wiring belongs to the live page only and must not be written into saved invoice HTML. */
const configuredGuestNameSpans = new WeakSet();


/* The guest label must stay fixed while the value next to it remains a normal editable field. */
function configureGuestNameSpan(guestNameParagraph) {
    /* A contenteditable child inside a contenteditable="false" parent is not reliably editable
       in Chromium. The paragraph is therefore ordinary text; only the value span is an editor. */
    guestNameParagraph.removeAttribute('contenteditable');
    guestNameParagraph.style.cursor = 'default';

    const guestNameSpan = guestNameParagraph.querySelector('span:not(.invoice_company_guest_label_span_class)');
    if (!guestNameSpan) return;

    let guestLabelSpan = guestNameParagraph.querySelector('.invoice_company_guest_label_span_class');
    if (!guestLabelSpan) {
        const labelTextNodes = Array.from(guestNameParagraph.childNodes)
            .filter(node => node.nodeType === Node.TEXT_NODE);
        const labelText = labelTextNodes.map(node => node.textContent).join('').trim() || 'GUEST BY:';

        guestLabelSpan = document.createElement('span');
        guestLabelSpan.className = 'invoice_company_guest_label_span_class';
        guestLabelSpan.textContent = `${labelText} `;
        guestNameParagraph.insertBefore(guestLabelSpan, guestNameSpan);
        labelTextNodes.forEach(node => node.remove());
    }

    guestLabelSpan.setAttribute('contenteditable', 'false');
    guestLabelSpan.style.userSelect = 'none';
    guestLabelSpan.style.pointerEvents = 'none';
    guestLabelSpan.style.cursor = 'default';

    guestNameSpan.classList.add('invoice_company_guest_value_span_class');
    guestNameSpan.setAttribute('contenteditable', 'true');
    guestNameSpan.tabIndex = 0;
    guestNameSpan.style.userSelect = 'text';
    guestNameSpan.style.cursor = 'text';
    guestNameSpan.style.textTransform = 'uppercase';

    const uppercaseGuestName = () => {
        const guestName = guestNameSpan.textContent;
        const uppercaseGuestName = guestName.toUpperCase();
        if (guestName === uppercaseGuestName) return;

        const selection = window.getSelection();
        let caretOffset = null;
        if (selection && selection.rangeCount > 0 && guestNameSpan.contains(selection.anchorNode)) {
            const textBeforeCaret = selection.getRangeAt(0).cloneRange();
            textBeforeCaret.selectNodeContents(guestNameSpan);
            textBeforeCaret.setEnd(selection.anchorNode, selection.anchorOffset);
            caretOffset = textBeforeCaret.toString().length;
        }

        guestNameSpan.textContent = uppercaseGuestName;

        if (caretOffset === null || !guestNameSpan.firstChild) return;
        const caretRange = document.createRange();
        caretRange.setStart(guestNameSpan.firstChild, Math.min(caretOffset, guestNameSpan.firstChild.length));
        caretRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(caretRange);
    };

    uppercaseGuestName();

    if (configuredGuestNameSpans.has(guestNameSpan)) return;
    configuredGuestNameSpans.add(guestNameSpan);
    guestNameSpan.addEventListener('input', uppercaseGuestName);
    guestNameSpan.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') e.preventDefault();
    });
}


/* The initial, unsaved invoice has the same behaviour as imported invoices. */
document.querySelectorAll('.invoice_company_guest_name_div_class > p:first-child')
    .forEach(configureGuestNameSpan);


/* Function to make all elements innerText editable */
makeDivContentEditable = function () {
    const parentDiv = document.getElementById('whole_invoice_company_section_id');
    const childElements = parentDiv.querySelectorAll("p, pre");

    childElements.forEach(element => {
        if (element.matches('.invoice_company_guest_name_div_class > p:first-child')) {
            configureGuestNameSpan(element);
            return;
        }

        element.setAttribute('contenteditable', true);

        element.addEventListener("focus", () => {
            element.style.outline = "none";
            element.style.border = "none";
        });

        element.addEventListener("blur", () => {
            element.style.outline = "";
            element.style.border = "";
        });

        element.addEventListener("input", () => {
            if (element.classList.contains("red_text_color_class")) {
                element.style.color = "black";
            }
        });

        element.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();

                const br = document.createElement("br");

                const selection = window.getSelection();
                const range = selection.getRangeAt(0);
                range.deleteContents(); // remove selected text if any
                range.insertNode(br);

                // Move caret after the <br>
                range.setStartAfter(br);
                range.setEndAfter(br);
                selection.removeAllRanges();
                selection.addRange(range);
            }
        });
    });
};








/* Download the PDF file */
async function checkThePdfNameToDownload() {

    if (document.getElementById("pdf_file_name_input_id").value !== '') {

        // Play a sound effect
        playSoundEffect('success');


        // Immediately disable the button and show "Great!" with gray background
        const button = document.getElementById('check_pdf_name_button');
        button.style.pointerEvents = 'none';
        button.style.background = 'gray'; // Use full background property to override CSS gradient
        button.style.cursor = 'not-allowed'; // Show disabled cursor
        button.innerText = 'Great!';


        // Wait for Supabase storage to finish before continuing
        await sendDataToSupabase();



        // Re-enable the button after Supabase finishes
        button.style.pointerEvents = 'auto';
        button.style.background = 'linear-gradient(145deg, #4fc3f7, #f06292)'; // Restore original gradient
        button.style.cursor = 'pointer'; // Restore pointer cursor
        button.innerText = 'Download';


        // Target all elements with the red text class
        const redTextElements = document.querySelectorAll('.red_text_color_class');

        
        // Store the original color and set the text color to black
        redTextElements.forEach(element => {
            element.dataset.originalColor = element.style.color; // Save original color
            element.style.color = 'black'; // Change to black for PDF
        });









        // Capture the div by ID
        const element = document.getElementById("whole_invoice_company_section_id");

        html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
        }).then(canvas => {
            const imgData = canvas.toDataURL("image/jpeg", 0.95);

            const imgWidthPx = canvas.width;
            const imgHeightPx = canvas.height;

            const pdfWidthMm = 210;      // A4 width
            const a4HeightMm = 297;      // A4 height
            const bottomPaddingMm = 10;  // Padding for tall content

            const pxPerMm = imgWidthPx / pdfWidthMm;
            const contentHeightMm = imgHeightPx / pxPerMm;

            // Add bottom padding only if height exceeds standard A4 height
            const pdfHeightMm = contentHeightMm > a4HeightMm
                ? contentHeightMm + bottomPaddingMm
                : a4HeightMm;

            const pdf = new jspdf.jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: [pdfWidthMm, pdfHeightMm]
            });

            // Position image at top-left, scaled to full width
            pdf.addImage(imgData, "JPEG", 0, 0, pdfWidthMm, contentHeightMm);

            const fileName = document.getElementById('pdf_file_name_input_id').value || "invoice";
            pdf.save(`${fileName}.pdf`);
        });




















        // Restore original red color after download
        redTextElements.forEach(element => {
            element.style.color = element.dataset.originalColor || 'red';
        });











    } else {
        // Play a sound effect
        playSoundEffect('error');

        const button = document.getElementById('check_pdf_name_button');

        // Change background to red gradient
        button.style.background = 'rgb(125, 46, 46)';

        setTimeout(() => {
            // Change background back to green gradient after 1 second
            button.style.background = '#4CAF50';
        }, 500);

    }
}










const printLatestFullMonthName = () => {
    const div = document.getElementById("invoice_company_main_table_div_id");
    if (!div) {
        console.warn("Div not found");
        return;
    }

    const text = div.innerText;

    const monthReplacements = {
        "Jan": "Jan", "Feb": "Feb", "Mar": "Mar", "Apr": "Apr",
        "Mei": "May", "May": "May", "Jun": "Jun", "Jul": "Jul",
        "Agu": "Aug", "Aug": "Aug", "Sep": "Sep", "Okt": "Oct",
        "Oct": "Oct", "Nov": "Nov", "Des": "Dec", "Dec": "Dec"
    };

    const datePattern = /(\d{1,2}) (\w{3}) (\d{4})|(\d{1,2}) - (\d{1,2}) (\w{3}) (\d{4})|(\d{1,2}) (\w{3}) - (\d{1,2}) (\w{3}) (\d{4})/g;

    let match;
    let latestDate = null;

    while ((match = datePattern.exec(text)) !== null) {
        let day, month, year;

        if (match[1] && match[2] && match[3]) {
            // Format: "21 Jan 2026"
            day = match[1];
            month = monthReplacements[match[2]] || match[2];
            year = match[3];
        } else if (match[4] && match[5] && match[6] && match[7]) {
            // Format: "3 - 8 Dec 2025"
            day = match[5]; // last day
            month = monthReplacements[match[6]] || match[6];
            year = match[7];
        } else if (match[8] && match[9] && match[10] && match[11] && match[12]) {
            // Format: "8 Dec - 1 Jan 2026"
            day = match[10]; // last day
            month = monthReplacements[match[11]] || match[11];
            year = match[12];
        }

        if (day && month && year) {
            const parsedDate = new Date(`${month} ${day}, ${year}`);
            if (!latestDate || parsedDate > latestDate) {
                latestDate = parsedDate;
            }
        }
    }

    if (latestDate) {
        const fullMonth = latestDate.toLocaleString("en-US", { month: "long" });
        const year = latestDate.getFullYear();
        const result = `${fullMonth} ${year}`;
        console.log("Latest Month-Year:", result);
        return result;
    }

    // if no date is found then return current user month and year
    const now = new Date();
    const currentMonth = now.toLocaleString("en-US", { month: "long" });
    const currentYear = now.getFullYear();
    const fallbackResult = `${currentMonth} ${currentYear}`;
    console.log("Fallback to Current Month-Year:", fallbackResult);
    return fallbackResult;
};

















// Global variable to track selection order
let inv_comp_indo_selectionOrder = [];

/* Only invoice rows count here; the payment/total rows share the row class but must not affect
   the number displayed beside the next invoices selected for import. */
function getInvCompIndoInvoiceRowCount() {
    const mainTableDiv = document.getElementById('invoice_company_main_table_div_id');
    return mainTableDiv
        ? mainTableDiv.querySelectorAll('.invoice_company_row_div_class:not(.last_invoice_company_row_div_class)').length
        : 0;
}


/* The source name is saved on newly imported rows. Older saved invoices do not have it, so their
   invoice number is also kept as a fallback match for the name shown in the import list. */
function getExistingInvCompIndoInvoiceKeys() {
    const mainTableDiv = document.getElementById('invoice_company_main_table_div_id');
    const rows = mainTableDiv
        ? mainTableDiv.querySelectorAll('.invoice_company_row_div_class:not(.last_invoice_company_row_div_class)')
        : [];
    const sourceNames = new Set();
    const invoiceNumbers = new Set();

    rows.forEach(row => {
        if (row.dataset.invCompSourceName) sourceNames.add(row.dataset.invCompSourceName);

        const invoiceNumber = getInvCompIndoInvoiceNumberKey(
            row.querySelector('.inv_tax_number_p_class')?.textContent
        );
        if (invoiceNumber) invoiceNumbers.add(invoiceNumber);
    });

    return { sourceNames, invoiceNumbers };
}


function getInvCompIndoInvoiceNumberKey(value) {
    const invoiceNumberMatch = String(value || '').match(/\d[\d/-]*/);
    return invoiceNumberMatch ? invoiceNumberMatch[0] : '';
}


function updateInvCompIndoExistingInvoiceHighlight(nameElement, existingKeys = getExistingInvCompIndoInvoiceKeys()) {
    const sourceName = nameElement.getAttribute('data-original-name') || '';
    const sourceNameKey = encodeURIComponent(sourceName);
    const invoiceNumber = getInvCompIndoInvoiceNumberKey(sourceName);
    const isAlreadyImported = existingKeys.sourceNames.has(sourceNameKey) ||
        (invoiceNumber && existingKeys.invoiceNumbers.has(invoiceNumber));

    nameElement.dataset.invCompAlreadyImported = String(Boolean(isAlreadyImported));
    nameElement.setAttribute('aria-disabled', String(Boolean(isAlreadyImported)));
    /* A name the user already picked keeps its green look when a search re-renders it,
       otherwise it would turn white and be skipped by the import */
    const isSelected = !isAlreadyImported && inv_comp_indo_selectionOrder.includes(nameElement);
    nameElement.style.backgroundColor = isAlreadyImported ? '#f57c00' : (isSelected ? 'rgb(0, 155, 0)' : 'white');
    nameElement.style.color = (isAlreadyImported || isSelected) ? 'white' : 'black';
    nameElement.style.cursor = isAlreadyImported ? 'not-allowed' : '';
    nameElement.style.pointerEvents = isAlreadyImported ? 'none' : '';
}


function highlightExistingInvCompIndoInvoices() {
    if (typeof invCompIndoNamesLoader === 'undefined') return;

    const existingKeys = getExistingInvCompIndoInvoiceKeys();
    invCompIndoNamesLoader.getAllNameElements().forEach(nameElement => {
        updateInvCompIndoExistingInvoiceHighlight(nameElement, existingKeys);
    });
}


/* Remove every pending importer choice, including a name hidden by a search filter. */
function resetInvCompIndoImportSelection() {
    inv_comp_indo_selectionOrder = [];

    if (typeof invCompIndoNamesLoader !== 'undefined') {
        invCompIndoNamesLoader.clearSelection();
    }

    const container = document.getElementById("all_supabase_stored_inv_comp_indo_data_names_for_importing_data_div");
    if (!container) return;

    container.querySelectorAll('.order-indicator').forEach(indicator => indicator.remove());
    container.querySelectorAll('h3').forEach(h3 => {
        h3.style.backgroundColor = 'white';
        h3.style.color = 'black';
        h3.removeAttribute('data-order');
        h3.style.position = '';
    });
}

// Function to import content for selected name
const inv_comp_indo_importContentForSelectedName = (clickedGoogleSheetDataName) => {

    // The orange entries already exist in the table and cannot be queued a second time.
    if (clickedGoogleSheetDataName.dataset.invCompAlreadyImported === 'true') return;

    playSoundEffect('click');

    if (inv_comp_indo_selectionOrder.includes(clickedGoogleSheetDataName)) {
        // Deselect: change back to white
        clickedGoogleSheetDataName.style.backgroundColor = 'white';
        clickedGoogleSheetDataName.style.color = 'black';

        // Remove from selection order
        const index = inv_comp_indo_selectionOrder.indexOf(clickedGoogleSheetDataName);
        if (index > -1) {
            inv_comp_indo_selectionOrder.splice(index, 1);
        }

        // Remove order indicator
        const orderIndicator = clickedGoogleSheetDataName.querySelector('.order-indicator');
        if (orderIndicator) {
            orderIndicator.remove();
        }
        clickedGoogleSheetDataName.removeAttribute('data-order');

        // Update order numbers for remaining selected items after the rows already in the table
        const existingInvoiceCount = getInvCompIndoInvoiceRowCount();
        inv_comp_indo_selectionOrder.forEach((h3, idx) => {
            const orderNumber = existingInvoiceCount + idx + 1;
            const indicator = h3.querySelector('.order-indicator');
            if (indicator) {
                indicator.textContent = orderNumber;
            }
            h3.setAttribute('data-order', orderNumber);
        });





        /* Set Today's Date */
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][today.getMonth()];
        const year = today.getFullYear();

        document.getElementById("today_inv_company_date_p_id").innerText = `Date: ${day} ${month} ${year}`;





    } else {
        // Select: change to green
        clickedGoogleSheetDataName.style.backgroundColor = 'rgb(0, 155, 0)';
        clickedGoogleSheetDataName.style.color = 'white';

        // Add to selection order (only if not already in the array)
        if (!inv_comp_indo_selectionOrder.includes(clickedGoogleSheetDataName)) {
            inv_comp_indo_selectionOrder.push(clickedGoogleSheetDataName);
        }

        // Add order indicator
        const orderNumber = getInvCompIndoInvoiceRowCount() + inv_comp_indo_selectionOrder.indexOf(clickedGoogleSheetDataName) + 1;
        clickedGoogleSheetDataName.setAttribute('data-order', orderNumber);
        clickedGoogleSheetDataName.style.position = 'relative';

        // Create or update order indicator
        let orderIndicator = clickedGoogleSheetDataName.querySelector('.order-indicator');
        if (!orderIndicator) {
            orderIndicator = document.createElement('span');
            orderIndicator.className = 'order-indicator';
            orderIndicator.style.cssText = `
                position: absolute;
                top: -5px;
                right: -5px;
                background: #ff6b6b;
                color: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                z-index: 10;
            `;
            clickedGoogleSheetDataName.appendChild(orderIndicator);
        }
        orderIndicator.textContent = orderNumber;
    }
};




/* Function to import the multiple inv tax (using saved inv company) */
const importMultipleSelectedInvCompIndoObjects = async () => {
    const mainTableDiv = document.getElementById("invoice_company_main_table_div_id");
    const container = document.getElementById("all_supabase_stored_inv_comp_indo_data_names_for_importing_data_div");

    /* Use the selection order itself (not the green color), so every picked name is imported
       even if a search re-rendered it; names already in the table are still left out */
    const selectedH3s = inv_comp_indo_selectionOrder.filter(h3 =>
        h3.dataset.invCompAlreadyImported !== 'true'
    );

    /* Show the loading before the reading and the rebuilding hold the page still */
    await showInvImportLoading();

    /* The saved content is only read for the names that were really selected */
    const selectedContents = await Promise.all(selectedH3s.map(
        h3 => invCompIndoNamesLoader.fetchContentForName(h3.getAttribute('data-original-name'))
    ));

    // Prepare an array to hold all rows' HTML
    let rowsHTML = "";

    selectedH3s.forEach((h3, selectedIndex) => {
        const importedContent = selectedContents[selectedIndex];

        if (importedContent) {
            playSoundEffect('success');

            const sourceNameKey = encodeURIComponent(h3.getAttribute('data-original-name') || '');

            // Parse the imported HTML content
            const tempDiv = document.createElement("div");
            tempDiv.innerHTML = importedContent;

            // Extract Invoice Number
            let invNumber = tempDiv.querySelector("#current_used_inv_number_span_id")?.innerText.trim() || "";

            // Extract Guest Name without surrounding parentheses
            let guestName = tempDiv.querySelector("#current_used_guest_name_p_id")?.innerText.trim() || "";
            guestName = guestName.replace(/^\((.*)\)$/, "$1").trim();


            // Extract all hotel date ranges
            const dateElements = tempDiv.querySelectorAll(".hotel_check_in_out_date_class");
            const dateRanges = Array.from(dateElements).map(p => p.innerText.trim());

            // Find first and last date for the period
            let allDates = [];
            dateRanges.forEach(range => {
                // Try to match "3 - 8 Dec 2025" or "8 Dec 2025"
                let match = range.match(/(\d{1,2})\s*-\s*(\d{1,2})\s*([A-Za-z]+)\s*(\d{4})/);
                if (match) {
                    const [, start, end, month, year] = match;
                    allDates.push(new Date(`${month} ${start}, ${year}`));
                    allDates.push(new Date(`${month} ${end}, ${year}`));
                } else {
                    // Try to match "8 Dec 2025"
                    let matchSingle = range.match(/(\d{1,2})\s*([A-Za-z]+)\s*(\d{4})/);
                    if (matchSingle) {
                        const [, day, month, year] = matchSingle;
                        allDates.push(new Date(`${month} ${day}, ${year}`));
                    }
                }
            });
            allDates = allDates.filter(d => !isNaN(d));
            allDates.sort((a, b) => a - b);

            let period = "";
            if (allDates.length > 0) {
                const first = allDates[0];
                const last = allDates[allDates.length - 1];
                const format = d => {
                    const day = String(d.getDate()).padStart(2, '0');
                    const month = d.toLocaleString('en-US', { month: 'short' });
                    const year = d.getFullYear();
                    return `${day} ${month} ${year}`;
                };
                period = `${format(first)} - ${format(last)}`;
            }

            // Extract all unique cities (split comma-separated values, trim, deduplicate)
            const hotelCities = Array.from(tempDiv.querySelectorAll(".hotel_location_value_class"));
            const transportCities = Array.from(tempDiv.querySelectorAll(".transportation_cities_text_options_class"));
            // Flatten all city names, splitting on commas
            const allCities = hotelCities.concat(transportCities)
                .flatMap(p => p.innerText.split(","))
                .map(city => city.trim())
                .filter(city => city.length > 0);
            const citySet = new Set();
            const cityDisplayNames = [];
            allCities.forEach(city => {
                let cityKey = city.toLowerCase();
                if (city && !citySet.has(cityKey)) {
                    citySet.add(cityKey);
                    cityDisplayNames.push(city);
                }
            });
            console.log('Extracted unique cities:', cityDisplayNames);
            const cityList = cityDisplayNames.join(", ");



            // Build the row HTML
            rowsHTML += `
                <div class="invoice_company_row_div_class" data-inv-comp-source-name="${sourceNameKey}">
                    <div>
                        <p class="inv_tax_number_p_class">${invNumber}</p>
                    </div>
                    <div>
                        <p class="${(period || "Unknown") === "Unknown" ? "red_text_color_class" : ""}">${period || "Unknown"}</p>
                    </div>
                    <div>
                        <p class="duplicate_this_element_class">${guestName}</p>
                    </div>
                    <div>
                        <p class="${(cityList || "Unknown") === "Unknown" ? "red_text_color_class" : ""}">${cityList || "Unknown"}</p>
                    </div>
                    <div style="border-right: 0.5px solid black;">
                        <p class="inv_rest_payment_or_deposit_number_p_class red_text_color_class">000</p>
                    </div>
                </div>
            `;



            /* Reset all h3 element color to default (white and black), the searched out ones included */
            invCompIndoNamesLoader.clearSelection();



        } else {
            playSoundEffect('error');
        }
    });

    /* Keep the current invoice rows and payment layout. New rows sit directly above the first
       payment row so the total row remains at the bottom and existing amounts are untouched. */
    if (rowsHTML) {
        const firstPaymentRow = mainTableDiv.querySelector('.last_invoice_company_row_div_class');

        if (firstPaymentRow) {
            firstPaymentRow.insertAdjacentHTML('beforebegin', rowsHTML);
        } else {
            mainTableDiv.insertAdjacentHTML('beforeend', rowsHTML);
            mainTableDiv.insertAdjacentHTML('beforeend', buildInvTaxPaymentRowHTML("TOTAL", true));
        }
    }


    // Attach event listeners to all editable number elements
    attachInvNumberFormattingAndCalculation();

    // Initial calculation
    updateAutomaticTotalPrice();

    // Optionally, re-apply editable and floating options functionality if needed
    if (typeof makeDivContentEditable === 'function') makeDivContentEditable();
    if (typeof setupDuplicateOptions === 'function') setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");

    // Setup drag and drop functionality
    setupDragAndDrop();



    /* Set Today's Date */
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][today.getMonth()];
    const year = today.getFullYear();

    document.getElementById("today_inv_company_date_p_id").innerText = `Date: ${day} ${month} ${year}`;



    /* Make the value of the 'new_or_imported_inv_company_variable' to tell the system we're editing now */
    new_or_imported_inv_company_variable = 'imported_inv_company';


    // Reset selection order (and the order numbers shown on the names) after import
    resetInvCompIndoImportSelection();


    hideOverlay();

    /* The invoice is fully rebuilt now */
    hideInvImportLoading();
};






setTimeout(() => {
    invCompIndoNamesLoader.start();
}, 500);

// Drag and Drop functionality for invoice rows
function setupDragAndDrop() {
    const container = document.getElementById('invoice_company_main_table_div_id');
    const rows = container.querySelectorAll('.invoice_company_row_div_class');
    let draggedElement = null;

    rows.forEach(row => {
        const firstDiv = row.querySelector('div:first-child');
        if (firstDiv) {
            firstDiv.draggable = true;
            firstDiv.style.cursor = 'grab';

            firstDiv.addEventListener('dragstart', (e) => {
                draggedElement = row;
                e.dataTransfer.effectAllowed = 'move';
                row.style.opacity = '0.5';
            });

            firstDiv.addEventListener('dragend', (e) => {
                row.style.opacity = '1';
                draggedElement = null;
            });
        }
    });

    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        const dragoverRow = e.target.closest('.invoice_company_row_div_class');
        if (dragoverRow && draggedElement !== dragoverRow) {
            const rect = dragoverRow.getBoundingClientRect();
            const midpoint = rect.top + rect.height / 2;

            // Clear all previous indicators
            container.querySelectorAll('.invoice_company_row_div_class').forEach(row => {
                row.style.borderTop = '';
                row.style.borderBottom = '';
            });

            if (e.clientY < midpoint) {
                dragoverRow.style.borderTop = '2px solid #4fc3f7';
            } else {
                dragoverRow.style.borderBottom = '2px solid #4fc3f7';
            }
        }
    });

    container.addEventListener('dragleave', (e) => {
        const rows = container.querySelectorAll('.invoice_company_row_div_class');
        rows.forEach(row => {
            row.style.borderTop = '';
            row.style.borderBottom = '';
        });
    });

    container.addEventListener('drop', (e) => {
        e.preventDefault();
        const dropTarget = e.target.closest('.invoice_company_row_div_class');

        if (draggedElement && dropTarget && draggedElement !== dropTarget) {
            const rect = dropTarget.getBoundingClientRect();
            const midpoint = rect.top + rect.height / 2;

            if (e.clientY < midpoint) {
                dropTarget.parentNode.insertBefore(draggedElement, dropTarget);
            } else {
                dropTarget.parentNode.insertBefore(draggedElement, dropTarget.nextSibling);
            }

            // Clear border indicators
            const rows = container.querySelectorAll('.invoice_company_row_div_class');
            rows.forEach(row => {
                row.style.borderTop = '';
                row.style.borderBottom = '';
            });

            // Re-setup drag and drop for new elements
            setupDragAndDrop();

            // Re-apply editable functionality
            if (typeof makeDivContentEditable === 'function') makeDivContentEditable();
            if (typeof setupDuplicateOptions === 'function') setupDuplicateOptions("duplicate_this_element_class", "invoice_company_row_div_class");

            // Recalculate total after reordering
            if (typeof updateAutomaticTotalPrice === 'function') updateAutomaticTotalPrice();
        }
    });
}







// Function to update the total price
function updateAutomaticTotalPrice() {
    const numberElements = document.querySelectorAll('.inv_rest_payment_or_deposit_number_p_class');
    let total = 0;
    numberElements.forEach(el => {
        // Remove commas and spaces, parse as float
        let value = parseFloat(el.innerText.replace(/,/g, '').replace(/\s/g, ''));
        if (!isNaN(value)) {
            total += value;
            // Only format if the element is not currently being edited
            if (!isInvTaxAmountBeingEdited(el)) {
                if (value === 0) {
                    el.innerText = '000';
                } else {
                    el.innerText = value.toLocaleString();
                }
            }
        } else {
            if (!isInvTaxAmountBeingEdited(el)) {
                el.innerText = '000';
            }
        }
    });

    /* The parts of the payment come first: once the payment was split, the total is built from
       what the parts add up to instead of the amounts of the invoice rows. The tax is taken off
       it either way */
    const partPaymentTotal = readInvTaxPartPaymentTotal();
    const totalToTax = partPaymentTotal === null ? total : partPaymentTotal;

    // Tax calculation
    let tax = 0;
    if (totalToTax >= 10000) {
        tax = 150;
    } else if (totalToTax >= 8000) {
        tax = 130;
    } else if (totalToTax >= 6000) {
        tax = 110;
    } else if (totalToTax >= 4000) {
        tax = 90;
    } else if (totalToTax >= 2000) {
        tax = 80;
    } else {
        tax = 60;
    }

    let totalWithTax = totalToTax - tax;
    if (totalWithTax < 0) {
        totalWithTax = 0;
    }

    const totalSpan = document.getElementById('aotumaticTotalPriceSpan');
    if (totalSpan) {
        totalSpan.textContent = totalWithTax === 0 ? '000' : totalWithTax.toLocaleString();
    }
}


/* What the part payment rows add up to, or null while the payment was not split and the total
   is built from the amounts of the invoice rows instead */
function readInvTaxPartPaymentTotal() {
    const partPrices = document.querySelectorAll('.inv_tax_part_payment_price_p_class');
    if (partPrices.length === 0) return null;

    let partsTotal = 0;

    partPrices.forEach(priceParagraph => {
        /* Everything that is not a digit goes, the "SAR" and the thousands separators with it */
        partsTotal += Number(priceParagraph.textContent.replace(/\D/g, '')) || 0;
    });

    return partsTotal;
}




// Function to Attach event listeners to all editable number elements
function attachInvNumberFormattingAndCalculation() {
    const numberElements = document.querySelectorAll('.inv_rest_payment_or_deposit_number_p_class');

    numberElements.forEach(el => {
        // Prevent duplicate listeners by removing any existing ones (optional safeguard)
        el.removeEventListener('input', updateAutomaticTotalPrice);
        el.addEventListener('input', updateAutomaticTotalPrice);

        el.removeEventListener('blur', formatNumberElement);
        el.addEventListener('blur', formatNumberElement);
    });

    function formatNumberElement(e) {
        const el = e.target;
        let value = parseFloat(el.innerText.replace(/,/g, '').replace(/\s/g, ''));
        if (!isNaN(value)) {
            el.innerText = value === 0 ? '000' : value.toLocaleString();
        } else {
            el.innerText = '000';
        }
    }
}






// Make the invoice company logo image clickable to change its source
function setupLogoImagePicker() {
    const logoImg = document.getElementById('inv_comp_logo');
    if (!logoImg) return;

    // Style cursor to indicate clickability
    logoImg.style.cursor = 'pointer';
    logoImg.title = 'Click to change logo';

    // Create a hidden file input
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    // When the image is clicked, trigger the file input
    logoImg.addEventListener('click', function () {
        fileInput.value = '';
        fileInput.click();
    });

    // When a file is selected, update the image src
    fileInput.addEventListener('change', function (event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                logoImg.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
};
