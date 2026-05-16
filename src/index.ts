import { Square } from "./core/Square";
import { SquarePageViewer } from './core/viewer/SquarePageViewer'
import { IViewer, MoveDirection } from "./core/types";
import $ from 'jquery'
import { SquareGroup } from "./core/SquareGroup";
import { createTeris, LShape } from "./core/viewer/Teris";
import { TerisRule } from "./core/TerusRule";
import { Game } from "./core/Game";
import { GamePageViewer } from "./core/viewer/GamePageViewer";


const viewer = new GamePageViewer()

const game = new Game(viewer);

$('#start').click(() => {
    game.start()
})
$('#pause').click(() => {
    game.pause()
})

$('.left').click(() => {
    game.controlLeft()
})

$('.right').click(() => {
    game.controlRight()
})

$('.down').click(() => {
    game.controlDown()
})

$('.rotate').click(() => {
    game.controlRotate()
})

