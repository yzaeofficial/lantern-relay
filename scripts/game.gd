extends Node2D

const GRID_SIZE := 7
const SOURCE := Vector2i(0, 3)
const RECEIVER := Vector2i(6, 3)
const MIRROR_CELLS := [
	Vector2i(2, 3),
	Vector2i(2, 1),
	Vector2i(5, 1),
	Vector2i(5, 3)
]
const WALLS := [Vector2i(4, 3)]
const STARTING_MIRRORS := [false, false, true, true]

var mirrors: Array[bool] = []
var beam_cells: Array[Vector2i] = []
var completed := false
var board_rect := Rect2()
var cell_size := 0.0
var reset_rect := Rect2()


func _ready() -> void:
	mirrors = STARTING_MIRRORS.duplicate()
	get_viewport().size_changed.connect(queue_redraw)
	_recalculate_beam()


func _draw() -> void:
	var viewport_size := get_viewport_rect().size
	draw_rect(Rect2(Vector2.ZERO, viewport_size), Color("#101923"), true)

	var board_side := minf(viewport_size.x - 48.0, viewport_size.y - 300.0)
	board_side = minf(board_side, 620.0)
	cell_size = board_side / float(GRID_SIZE)
	board_rect = Rect2(
		Vector2((viewport_size.x - board_side) * 0.5, (viewport_size.y - board_side) * 0.5 + 12.0),
		Vector2(board_side, board_side)
	)

	draw_string(ThemeDB.fallback_font, Vector2(20.0, 64.0), "LANTERN RELAY", HORIZONTAL_ALIGNMENT_CENTER, viewport_size.x - 40.0, 34, Color("#f2e7c8"))
	draw_string(ThemeDB.fallback_font, Vector2(20.0, 102.0), "Rotate the mirrors. Guide the light.", HORIZONTAL_ALIGNMENT_CENTER, viewport_size.x - 40.0, 18, Color("#a9bac5"))

	_draw_board()
	_draw_beam()
	_draw_endpoints()
	_draw_mirrors()
	_draw_footer(viewport_size)


func _draw_board() -> void:
	draw_rect(board_rect, Color("#172632"), true)
	for y in range(GRID_SIZE):
		for x in range(GRID_SIZE):
			var cell := Vector2i(x, y)
			var rect := _cell_rect(cell)
			draw_rect(rect, Color("#1b2d39"), true)
			draw_rect(rect, Color("#304552"), false, 1.5)
			if WALLS.has(cell):
				draw_rect(rect.grow(-5.0), Color("#52616a"), true)
				draw_line(rect.position + Vector2(12.0, 12.0), rect.end - Vector2(12.0, 12.0), Color("#82919a"), 3.0)
				draw_line(Vector2(rect.end.x - 12.0, rect.position.y + 12.0), Vector2(rect.position.x + 12.0, rect.end.y - 12.0), Color("#82919a"), 3.0)


func _draw_beam() -> void:
	if beam_cells.size() < 2:
		return
	var points := PackedVector2Array()
	for cell in beam_cells:
		points.append(_cell_center(cell))
	draw_polyline(points, Color("#f7d66b"), maxf(4.0, cell_size * 0.075), true)
	for point in points:
		draw_circle(point, maxf(3.0, cell_size * 0.045), Color("#fff0a8"))


func _draw_endpoints() -> void:
	var source_center := _cell_center(SOURCE)
	var receiver_center := _cell_center(RECEIVER)
	draw_circle(source_center, cell_size * 0.25, Color("#f4c95d"))
	draw_circle(source_center, cell_size * 0.13, Color("#fff4c4"))
	draw_circle(receiver_center, cell_size * 0.27, Color("#4d6b70"))
	draw_circle(receiver_center, cell_size * 0.17, Color("#9de6c4") if completed else Color("#334b52"))


func _draw_mirrors() -> void:
	for index in range(MIRROR_CELLS.size()):
		var rect := _cell_rect(MIRROR_CELLS[index]).grow(-cell_size * 0.2)
		var center := rect.get_center()
		var offset := cell_size * 0.19
		draw_circle(center, cell_size * 0.25, Color("#294452"))
		if mirrors[index]:
			draw_line(center + Vector2(-offset, offset), center + Vector2(offset, -offset), Color("#d7f1f0"), 7.0, true)
		else:
			draw_line(center + Vector2(-offset, -offset), center + Vector2(offset, offset), Color("#d7f1f0"), 7.0, true)
		draw_circle(center, 3.0, Color.WHITE)


func _draw_footer(viewport_size: Vector2) -> void:
	var status := "Tap a mirror to rotate it"
	var status_color := Color("#a9bac5")
	if completed:
		status = "LIGHT RESTORED"
		status_color = Color("#9de6c4")
	draw_string(ThemeDB.fallback_font, Vector2(20.0, board_rect.end.y + 54.0), status, HORIZONTAL_ALIGNMENT_CENTER, viewport_size.x - 40.0, 24, status_color)
	reset_rect = Rect2(Vector2((viewport_size.x - 190.0) * 0.5, board_rect.end.y + 82.0), Vector2(190.0, 56.0))
	draw_rect(reset_rect, Color("#294452"), true)
	draw_string(ThemeDB.fallback_font, reset_rect.position + Vector2(0.0, 36.0), "RESET PUZZLE", HORIZONTAL_ALIGNMENT_CENTER, reset_rect.size.x, 17, Color("#f2e7c8"))


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch and event.pressed:
		_handle_press(event.position)
	elif event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		_handle_press(event.position)


func _handle_press(position: Vector2) -> void:
	if reset_rect.has_point(position):
		_reset_puzzle()
		return
	if completed or not board_rect.has_point(position) or cell_size <= 0.0:
		return

	var local_position := position - board_rect.position
	var cell := Vector2i(int(floor(local_position.x / cell_size)), int(floor(local_position.y / cell_size)))
	var mirror_index := MIRROR_CELLS.find(cell)
	if mirror_index >= 0:
		mirrors[mirror_index] = not mirrors[mirror_index]
		_recalculate_beam()


func _recalculate_beam() -> void:
	beam_cells.clear()
	completed = false
	var current := SOURCE
	var direction := Vector2i.RIGHT
	var visited := {}
	beam_cells.append(current)

	for step in range(GRID_SIZE * GRID_SIZE * 4):
		current += direction
		if current.x < 0 or current.y < 0 or current.x >= GRID_SIZE or current.y >= GRID_SIZE:
			break
		beam_cells.append(current)
		if current == RECEIVER:
			completed = true
			break
		if WALLS.has(current):
			break
		var mirror_index := MIRROR_CELLS.find(current)
		if mirror_index >= 0:
			var visit_key := Vector4i(current.x, current.y, direction.x, direction.y)
			if visited.has(visit_key):
				break
			visited[visit_key] = true
			direction = _reflect(direction, mirrors[mirror_index])
	queue_redraw()


func _reflect(direction: Vector2i, slash: bool) -> Vector2i:
	if slash:
		return Vector2i(-direction.y, -direction.x)
	return Vector2i(direction.y, direction.x)


func _reset_puzzle() -> void:
	mirrors = STARTING_MIRRORS.duplicate()
	_recalculate_beam()


func _cell_rect(cell: Vector2i) -> Rect2:
	return Rect2(board_rect.position + Vector2(cell.x, cell.y) * cell_size, Vector2.ONE * cell_size)


func _cell_center(cell: Vector2i) -> Vector2:
	return _cell_rect(cell).get_center()
