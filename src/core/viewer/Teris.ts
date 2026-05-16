import { SquareGroup } from "../SquareGroup";
import { Point, Shape, } from "../types";

export class TShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: -1 }],
            _centerPoint,
            _color
        )
    }

}

export class LShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: -2, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: -1 }],
            _centerPoint,
            _color
        )
    }
}

export class LMirrorShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: 2, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: -1 }],
            _centerPoint,
            _color
        )
    }
}

export class SShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 1 }],
            _centerPoint,
            _color
        )
    }
    rotate() {
        super.rotate();
        this._isClock = !this._isClock
    }
}

export class SMirrorShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
            _centerPoint,
            _color
        )
    }
}

export class SquareShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
            _centerPoint,
            _color
        )
    }
    afterRotateShape(): Shape {
        return this.shape
    }
}

export class LineShape extends SquareGroup {
    constructor(_centerPoint: Point, _color: string) {
        super(
            [{ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }],
            _centerPoint,
            _color
        )
    }
}


const terisShapes = [
    TShape, LShape, LMirrorShape, SShape, SMirrorShape, SquareShape, LineShape
]

export const colors = [
    "red", "green", "blue", "orange"
]

export function getRandom(min: number, max: number) {
    const dec = max - min
    return Math.floor(Math.random() * dec + min)
}


// 随机产生一个方块，形状和颜色随机
export function createTeris(centerPoint: Point) {
    const index = getRandom(0, terisShapes.length)
    const shape = terisShapes[index]
    const colorIndex = getRandom(0, colors.length)
    return new shape(centerPoint, colors[colorIndex])

}