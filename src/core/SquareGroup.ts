import { Square } from "./Square";
import { Point, Shape } from "./types";

export class SquareGroup {

    private _squares: readonly Square[] = [];

    constructor(private _shape: Shape,
        private _centerPoint: Point,
        private _color: string) {
        const arr: Square[] = []
        this._shape.forEach(p => {
            const sq = new Square({
                x: this._centerPoint.x + p.x,
                y: this._centerPoint.y + p.y
            }, this._color)
            arr.push(sq)
        })
        this._squares = arr
    }

    get squares() {
        return this._squares
    }

    get shape() {
        return this._shape
    }

    get centerPoint(): Point {
        return this._centerPoint;
    }
    set centerPoint(p) {
        this._centerPoint = p
        this.setSquirePoint()
    }

    private setSquirePoint() {
        this._shape.forEach((p, i) => {
            this._squares[i].point = {
                x: this._centerPoint.x + p.x,
                y: this._centerPoint.y + p.y
            }
        })
    }

    // 是否顺时针旋转
    protected _isClock = true;
    afterRotateShape(): Shape {
        if (this._isClock) {
            return this._shape.map(p => {
                return {
                    x: -p.y,
                    y: p.x
                }
            })
        }
        return this._shape.map(p => {
            return {
                x: p.y,
                y: -p.x
            }
        })
    }
    rotate() {
        const newShape = this.afterRotateShape();
        this._shape = newShape
        this.setSquirePoint()
    }
}