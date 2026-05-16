// 提供函数 根据游戏规则判断各种情况

import GameConfig from "./GameConfig";
import { Square } from "./Square";
import { SquareGroup } from "./SquareGroup";
import { MoveDirection, Point, Shape } from "./types";

function isPoint(obj: any): obj is Point {
    if (typeof obj.x === 'undefined') {
        return false
    }
    return true
}

export class TerisRule {

    // 
    static canIMove(shape: Shape, targetPoint: Point, exists: Square[]): boolean {
        // 假设中心点移动到了目标位置，算出每个方块的坐标
        const targetSquarePoint: Point[] = shape.map(item => {
            return {
                x: item.x + targetPoint.x,
                y: item.y + targetPoint.y
            }
        })
        // 边界判断,方块的坐标是否超出边界
        let result = targetSquarePoint.some(item => {
            // 是否在棋盘上
            return (item.x < 0 || item.x > GameConfig.panelSize.width - 1)
                || (item.y < 0 || item.y > GameConfig.panelSize.height - 1)
        })
        // true 表示超出边界return false 不能移动
        if (result) {
            return false
        }

        // 判断目标方块是否有重叠
        result = targetSquarePoint.some(p =>
            exists.some(sq => sq.point.x === p.x && sq.point.y === p.y)
        )

        if (result) {
            return false
        }

        return true
    }

    static move(teris: SquareGroup, targetPoint: Point, exists: Square[]): boolean
    static move(teris: SquareGroup, direction: MoveDirection, exists: Square[]): boolean
    static move(teris: SquareGroup, targetPointOrDirection: Point | MoveDirection, exists: Square[]): boolean {
        if (isPoint(targetPointOrDirection)) {
            if (this.canIMove(teris.shape, targetPointOrDirection, exists)) {
                teris.centerPoint = targetPointOrDirection
                return true
            }
            return false
        }
        else {
            let targetPoint: Point;
            if (targetPointOrDirection === MoveDirection.down) {
                targetPoint = {
                    x: teris.centerPoint.x,
                    y: teris.centerPoint.y + 1
                }
            } else if (targetPointOrDirection === MoveDirection.right) {
                targetPoint = {
                    x: teris.centerPoint.x + 1,
                    y: teris.centerPoint.y
                }
            } else {
                targetPoint = {
                    x: teris.centerPoint.x - 1,
                    y: teris.centerPoint.y
                }
            }
            return this.move(teris, targetPoint, exists)
        }

    }

    static moveDirectly(teris: SquareGroup, direction: MoveDirection, exists: Square[]) {
        while (this.move(teris, direction, exists)) {
        }
    }

    static rotate(teris: SquareGroup, exists: Square[]): boolean {
        const newShape = teris.afterRotateShape();
        if (this.canIMove(newShape, teris.centerPoint, exists)) {
            teris.rotate()
            return true
        }
        return false
    }


    // 消除方块并返回消除的行数
    static deleteSquire(exists: Square[]): number {
        const ys = exists.map(sq => sq.point.y)
        const maxY = Math.max(...ys)
        const minY = Math.min(...ys)
        let num = 0;
        for (let y = minY; y <= maxY; y++) {
            if (this.deleteLine(exists, y)) {
                num = num + 1;
            }

        }
        return num
    }

    private static deleteLine(exists: Square[], y: number): boolean {
        const square = exists.filter(sq => sq.point.y === y)

        // 这一行都有方块，可以消除
        if (square.length === GameConfig.panelSize.width) {
            square.forEach(sq => {
                // 从界面上移除
                if (sq.viewer) {
                    sq.viewer.remove()
                }
                // 从数组里移除
                const index = exists.indexOf(sq)
                exists.splice(index, 1)
            })
            // 其余的方块向下移动
            exists.filter(sq => sq.point.y < y).forEach(sq => {
                sq.point = {
                    x: sq.point.x,
                    y: sq.point.y + 1
                }
            })
            return true
        }
        return false
    }

}