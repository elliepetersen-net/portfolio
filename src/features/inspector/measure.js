const px = (n) => Math.round(n) + " px";
const number = (v) => parseFloat(v) || 0;
const tracks = (val) => val.split(" ").filter((x) => x.endsWith("px"));
function gridAncestor(el, canvas) {
    let p = el;
    while (p && p !== canvas) {
        if (getComputedStyle(p).display.includes("grid")) return p;
        p = p.parentElement;
    }
    return canvas;
}
export function readLayout(canvas, selected) {
    if (!canvas) return null;
    const cc = getComputedStyle(canvas),
        canvasRect = canvas.getBoundingClientRect(),
        cols = tracks(cc.gridTemplateColumns);
    const result = {
        guides: {
            left: number(cc.paddingLeft) + number(cc.borderLeftWidth),
            right: number(cc.paddingRight) + number(cc.borderRightWidth),
        },
        canvas: [
            ["Width", px(canvasRect.width)],
            ["Columns", String(cols.length || 12)],
            ["Column width", cols[0] || "—"],
            ["Gutter", cc.columnGap],
            ["Horizontal padding", cc.paddingLeft + " / " + cc.paddingRight],
        ],
    };
    if (!selected || !selected.isConnected) return result;
    const cs = getComputedStyle(selected),
        r = selected.getBoundingClientRect(),
        parent = gridAncestor(selected, canvas),
        pc = getComputedStyle(parent),
        parentTracks = tracks(pc.gridTemplateColumns);
    result.selection = {
        name: selected.dataset.token,
        dimensions: [
            ["X", px(r.left - canvasRect.left)],
            ["Y", px(r.top - canvasRect.top)],
            ["Width", px(r.width)],
            ["Height", px(r.height)],
        ],
        layout: [
            ["Display", cs.display],
            ["Padding T / R", cs.paddingTop + " / " + cs.paddingRight],
            ["Padding B / L", cs.paddingBottom + " / " + cs.paddingLeft],
            ["Margin T / R", cs.marginTop + " / " + cs.marginRight],
            ["Margin B / L", cs.marginBottom + " / " + cs.marginLeft],
            ["Row gap", cs.rowGap],
            ["Column gap", cs.columnGap],
            ["Direction", cs.display.includes("flex") ? cs.flexDirection : "—"],
            ["Grid context", parent.dataset.token || "Canvas"],
            [
                "Grid tracks",
                parentTracks.length
                    ? parentTracks.length +
                      (parentTracks.length === 1 ? " column" : " columns")
                    : "—",
            ],
            [
                "Grid column gutter",
                parentTracks.length > 1 ? pc.columnGap : "0px",
            ],
            ["Grid row gap", pc.rowGap],
        ],
        appearance: [
            ["Font", cs.fontSize + " / " + cs.fontWeight],
            ["Text", cs.color],
            ["Fill", cs.backgroundColor],
            ["Radius", cs.borderRadius],
            ["Border", cs.borderWidth + " " + cs.borderStyle],
        ],
    };
    if (r.bottom < 68 || r.top > innerHeight) return result;
    const segments = [];
    const push = (kind, style, label) => segments.push({ kind, style, label });
    const pad = ["Top", "Right", "Bottom", "Left"].map((x) =>
        number(cs["padding" + x]),
    );
    const margin = ["Top", "Right", "Bottom", "Left"].map((x) =>
        Math.max(0, number(cs["margin" + x])),
    );
    if (margin[0])
        push(
            "margin horizontal",
            { left: 0, right: 0, top: -margin[0], height: margin[0] },
            margin[0],
        );
    if (margin[2])
        push(
            "margin horizontal",
            { left: 0, right: 0, bottom: -margin[2], height: margin[2] },
            margin[2],
        );
    if (margin[3])
        push(
            "margin vertical",
            { left: -margin[3], top: 0, bottom: 0, width: margin[3] },
            margin[3],
        );
    if (margin[1])
        push(
            "margin vertical",
            { right: -margin[1], top: 0, bottom: 0, width: margin[1] },
            margin[1],
        );
    if (pad[0])
        push(
            "padding horizontal",
            { left: 0, right: 0, top: 0, height: pad[0] },
            pad[0],
        );
    if (pad[2])
        push(
            "padding horizontal",
            { left: 0, right: 0, bottom: 0, height: pad[2] },
            pad[2],
        );
    if (pad[3])
        push(
            "padding vertical",
            { left: 0, top: pad[0], bottom: pad[2], width: pad[3] },
            pad[3],
        );
    if (pad[1])
        push(
            "padding vertical",
            { right: 0, top: pad[0], bottom: pad[2], width: pad[1] },
            pad[1],
        );
    if (cs.display.includes("grid")) {
        let x = pad[3] + number(cs.borderLeftWidth),
            g = number(cs.columnGap);
        tracks(cs.gridTemplateColumns)
            .map(number)
            .slice(0, -1)
            .forEach((w) => {
                x += w;
                if (g)
                    push(
                        "gutter",
                        { left: x, width: g, top: pad[0], bottom: pad[2] },
                        g,
                    );
                x += g;
            });
        let y = pad[0] + number(cs.borderTopWidth),
            rg = number(cs.rowGap);
        tracks(cs.gridTemplateRows)
            .map(number)
            .slice(0, -1)
            .forEach((h) => {
                y += h;
                if (rg)
                    push(
                        "gutter",
                        { top: y, height: rg, left: pad[3], right: pad[1] },
                        rg,
                    );
                y += rg;
            });
    }
    result.overlay = {
        style: { left: r.left, top: r.top, width: r.width, height: r.height },
        segments,
        dimension: Math.round(r.width) + " × " + Math.round(r.height),
    };
    return result;
}
