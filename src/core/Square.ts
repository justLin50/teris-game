import { IViewer, Point } from "./types";


// 小方块类 能处理自己的数据 坐标变化时，就需要显示
export class Square {
    // 逻辑坐标
    private _point: Point
    private _color: string

    // 
    private _viewer?: IViewer | undefined

    constructor(point: Point, color: string) {
        this._point = point;
        this._color = color
    }

    get point() {
        return this._point;
    }

    set point(val: Point) {
        this._point = val
        if (this._viewer) {
            this._viewer.show()
        }
    }

    get color() {
        return this._color
    }

    get viewer() {
        return this._viewer!
    }

    set viewer(view: IViewer) {
        this._viewer = view
        if (view) {
            this._viewer.show()
        }
    }
}