
    function num(id) {
      const v = parseFloat(document.getElementById(id).value);
      return isNaN(v) || v < 0 ? 0 : v;
    }
    function fmt(n) { return ["$", "$", "£", "€"][document.getElementById("processingRegion").selectedIndex] + n.toFixed(2); }
    function recalc() {
      const itemPrice = num("itemPrice");
      const shippingCharged = num("shippingCharged");
      const itemCost = num("itemCost");
      const shippingCost = num("shippingCost");
      const [procPct, procFixed] = document.getElementById("processingRegion").value.split(",").map(Number);
      const adsPct = parseFloat(document.getElementById("offsiteAds").value) || 0;

      const revenue = itemPrice + shippingCharged;
      const listingFee = revenue > 0 ? 0.20 : 0;
      const txFee = revenue * 0.065;
      const procFee = revenue > 0 ? (revenue * procPct + procFixed) : 0;
      const adsFee = revenue * adsPct;
      const totalFees = listingFee + txFee + procFee + adsFee;
      const totalCosts = itemCost + shippingCost;
      const net = revenue - totalFees - totalCosts;
      const margin = revenue > 0 ? (net / revenue) * 100 : 0;

      document.getElementById("outRevenue").textContent = fmt(revenue);
      document.getElementById("outListing").textContent = (listingFee ? "-" : "") + fmt(listingFee);
      document.getElementById("outTx").textContent = (txFee ? "-" : "") + fmt(txFee);
      document.getElementById("outProc").textContent = (procFee ? "-" : "") + fmt(procFee);
      document.getElementById("outAds").textContent = (adsFee ? "-" : "") + fmt(adsFee);
      document.getElementById("outTotalFees").textContent = (totalFees ? "-" : "") + fmt(totalFees);
      document.getElementById("outCosts").textContent = (totalCosts ? "-" : "") + fmt(totalCosts);

      const netEl = document.getElementById("outNet");
      netEl.textContent = fmt(net) + " (" + margin.toFixed(1) + "%)";
      if (!revenue) netEl.textContent = fmt(net) + " (—)";
      netEl.className = net >= 0 ? "profit-good" : "profit-bad";

      document.querySelector(".bar-wrap").hidden = revenue <= 0;
      if (revenue > 0) {
        const pW = Math.max(0, (net / revenue) * 100);
        const cW = Math.max(0, (totalCosts / revenue) * 100);
        const fW = Math.max(0, (totalFees / revenue) * 100);
        const sum = pW + cW + fW || 1;
        document.getElementById("barProfit").style.width = (pW / sum * 100).toFixed(1) + "%";
        document.getElementById("barCost").style.width = (cW / sum * 100).toFixed(1) + "%";
        document.getElementById("barFee").style.width = (fW / sum * 100).toFixed(1) + "%";
      }
    }
    ["itemPrice","shippingCharged","itemCost","shippingCost","processingRegion","offsiteAds"].forEach(id => {
      document.getElementById(id).addEventListener("input", recalc);
      document.getElementById(id).addEventListener("change", recalc);
    });
    recalc();
  