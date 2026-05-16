import { Game } from "../Game";
import GameConfig from "../GameConfig";
import { SquareGroup } from "../SquareGroup";
import { GameStatus, GameViewer } from "../types";
import PageConfig from "./PageConfig";
import { SquarePageViewer } from "./SquarePageViewer";
import $ from 'jquery'

export class GamePageViewer implements GameViewer {

    private _nextDom = $('#next')
    private _panelDom = $('#panel')
    private _scoreDom = $('.score')
    private _msgDom = $('.msg')
    showNext(teris: SquareGroup): void {
        teris.squares.forEach(sq => {
            sq.viewer = new SquarePageViewer(sq, this._nextDom)
        })
    }
    switch(teris: SquareGroup): void {
        teris.squares.forEach(sq => {
            sq.viewer!.remove()
            sq.viewer = new SquarePageViewer(sq, this._panelDom)
        })
    }
    init(game: Game) {
        // 设置区域宽高
        this._panelDom.css({
            width: GameConfig.panelSize.width * PageConfig.SquareSize.width,
            height: GameConfig.panelSize.height * PageConfig.SquareSize.height
        })
        this._nextDom.css({
            width: GameConfig.nexSize.width * PageConfig.SquareSize.width,
            height: GameConfig.nexSize.height * PageConfig.SquareSize.height
        })

        // 注册键盘事件
        $(document).keydown(e => {
            if (e.keyCode === 37) {
                game.controlLeft()
            }
            if (e.keyCode === 38) {
                game.controlRotate()
            }
            if (e.keyCode === 39) {
                game.controlRight()
            }
            if (e.keyCode === 40) {
                game.controlDown()
            }
            if (e.keyCode === 32) {
                if (game.gameStatus === GameStatus.playing) {
                    game.pause()
                } else {
                    game.start()
                }
            }
        })
    }

    showScore(number: number) {
        this._scoreDom.html(number.toString())
    }

    onGamePause(): void {
        this._msgDom.find("p").html("游戏暂停")
        this._msgDom.css({ display: "flex" })
    }
    onGameStart(): void {
        this._msgDom.hide()
    }
    onGameOver(): void {
        this._msgDom.find("p").html("游戏结束")
        this._msgDom.css({ display: "flex" })
    }
}