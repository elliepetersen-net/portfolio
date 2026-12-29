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
// Empty space between boxes: each box to its nearest neighbour on the right and
// below. Boxes are { left, top, right, bottom }.
export function gapsBetween(items) {
    return items.flatMap((box) =>
        gapsAround(
            box,
            items.filter((other) => other !== box),
        ).filter(({ side }) => side === 1 || side === 2),
    );
}

// Nearest neighbour on each side: 0 top, 1 right, 2 bottom, 3 left.
export function gapsAround(box, others) {
    const nearest = [];
    for (const other of others) {
        const top = Math.max(box.top, other.top),
            bottom = Math.min(box.bottom, other.bottom),
            left = Math.max(box.left, other.left),
            right = Math.min(box.right, other.right);
        let gap;
        if (bottom - top > 1 && left - right > -1)
            gap = {
                side: other.left >= box.right ? 1 : 3,
                top,
                bottom,
                left: right,
                right: left,
                size: Math.round(left - right),
            };
        else if (right - left > 1 && top - bottom > -1)
            gap = {
                side: other.top >= box.bottom ? 2 : 0,
                top: bottom,
                bottom: top,
                left,
                right,
                size: Math.round(top - bottom),
            };
        if (gap && !(nearest[gap.side]?.size <= gap.size))
            nearest[gap.side] = gap;
    }
    // A touching neighbour has no gap, but still hides whatever is behind it.
    return nearest.filter((gap) => gap?.size > 0);
}

// Children that take up space in the layout. Artwork layers are positioned
// freely, so they are left out.
const layoutChildren = (el) =>
    [...el.children].filter((child) => {
        const { width, height } = child.getBoundingClientRect(),
            { position, visibility } = getComputedStyle(child);
        return (
            width > 0 &&
            height > 0 &&
            visibility !== "hidden" &&
            !["absolute", "fixed"].includes(position)
        );
    });
const boxes = (el, except) =>
    layoutChildren(el)
        .filter((child) => child !== except)
        .map((child) => child.getBoundingClientRect());
const holdsText = (el) =>
    [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

// Gaps between the children, and one level further in for groups such as a
// column of text beside an image.
function innerGaps(el, depth = 2) {
    if (!depth || holdsText(el) || el.closest("svg")) return [];
    return [
        ...gapsBetween(boxes(el)),
        ...layoutChildren(el).flatMap((child) => innerGaps(child, depth - 1)),
    ];
}

export function readLayout(canvas, selected) {
    if (!canvas) return null;
    const cc = getComputedStyle(canvas),
        canvasRect = canvas.getBoundingClientRect(),
        guide = canvas.querySelector(".grid-guide"),
        gc = getComputedStyle(guide),
        cols = tracks(gc.gridTemplateColumns);
    const result = {
        canvas: [
            ["Width", px(canvasRect.width)],
            ["Columns", String(cols.length)],
            ["Column width", cols[0] || "—"],
            ["Gutter", gc.columnGap],
            ["Side margins", gc.left + " / " + gc.right],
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
    // Distance to the elements next to the selection. This already includes any
    // margin, so margins are only drawn on sides without a neighbour.
    const outside =
        selected === canvas
            ? []
            : gapsAround(r, boxes(selected.parentElement, selected));
    for (const { side } of outside) margin[side] = 0;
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
    const between = (gap) =>
        push(
            "gap",
            {
                left: gap.left - r.left,
                top: gap.top - r.top,
                width: gap.right - gap.left,
                height: gap.bottom - gap.top,
            },
            gap.size,
        );
    innerGaps(selected).forEach(between);
    outside.forEach(between);
    result.overlay = {
        style: { left: r.left, top: r.top, width: r.width, height: r.height },
        segments,
        dimension: Math.round(r.width) + " × " + Math.round(r.height),
    };
    return result;
}
