import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TetrisMini = ({ isVisible, onClose }) => {
    const canvasRef = useRef(null);
    const gameLoopRef = useRef(null);
    const [gameState, setGameState] = useState({
        board: Array(20).fill().map(() => Array(10).fill(0)),
        currentPiece: null,
        currentX: 0,
        currentY: 0,
        score: 0,
        gameOver: false,
        isPlaying: false,
        level: 1,
        linesCleared: 0
    });

    // Tetris pieces with technology-themed colors
    const pieces = [
        {
            shape: [[1, 1, 1, 1]], // I piece
            color: '#3B82F6', // Blue - Unity
            name: 'Unity'
        },
        {
            shape: [[1, 1], [1, 1]], // O piece
            color: '#10B981', // Green - C#
            name: 'C#'
        },
        {
            shape: [[0, 1, 0], [1, 1, 1]], // T piece
            color: '#F59E0B', // Orange - Blender
            name: 'Blender'
        },
        {
            shape: [[1, 1, 0], [0, 1, 1]], // S piece
            color: '#EF4444', // Red - Rider
            name: 'Rider'
        },
        {
            shape: [[0, 1, 1], [1, 1, 0]], // Z piece
            color: '#8B5CF6', // Purple - Xcode
            name: 'Xcode'
        },
        {
            shape: [[1, 0, 0], [1, 1, 1]], // L piece
            color: '#06B6D4', // Cyan - Swift
            name: 'Swift'
        },
        {
            shape: [[0, 0, 1], [1, 1, 1]], // J piece
            color: '#F97316', // Orange - Figma
            name: 'Figma'
        }
    ];

    // Initialize game
    const initGame = useCallback(() => {
        const newPiece = pieces[Math.floor(Math.random() * pieces.length)];
        setGameState({
            board: Array(20).fill().map(() => Array(10).fill(0)),
            currentPiece: newPiece,
            currentX: 4,
            currentY: 0,
            score: 0,
            gameOver: false,
            isPlaying: true,
            level: 1,
            linesCleared: 0
        });
    }, []);

    // Check if piece can be placed
    const canPlacePiece = (piece, x, y, board) => {
        for (let py = 0; py < piece.shape.length; py++) {
            for (let px = 0; px < piece.shape[py].length; px++) {
                if (piece.shape[py][px]) {
                    const newX = x + px;
                    const newY = y + py;
                    if (newX < 0 || newX >= 10 || newY >= 20 || (newY >= 0 && board[newY][newX])) {
                        return false;
                    }
                }
            }
        }
        return true;
    };

    // Place piece on board
    const placePiece = (piece, x, y, board) => {
        const newBoard = board.map(row => [...row]);
        for (let py = 0; py < piece.shape.length; py++) {
            for (let px = 0; px < piece.shape[py].length; px++) {
                if (piece.shape[py][px]) {
                    const newX = x + px;
                    const newY = y + py;
                    if (newY >= 0) {
                        newBoard[newY][newX] = piece.color;
                    }
                }
            }
        }
        return newBoard;
    };

    // Clear completed lines
    const clearLines = (board) => {
        const newBoard = board.filter(row => row.some(cell => cell === 0));
        const linesCleared = board.length - newBoard.length;
        const emptyLines = Array(linesCleared).fill().map(() => Array(10).fill(0));
        return { board: [...emptyLines, ...newBoard], linesCleared };
    };

    // Move piece down
    const moveDown = useCallback(() => {
        if (!gameState.isPlaying || gameState.gameOver) return;

        setGameState(prev => {
            if (canPlacePiece(prev.currentPiece, prev.currentX, prev.currentY + 1, prev.board)) {
                return { ...prev, currentY: prev.currentY + 1 };
            } else {
                // Place piece
                const newBoard = placePiece(prev.currentPiece, prev.currentX, prev.currentY, prev.board);
                const { board: clearedBoard, linesCleared } = clearLines(newBoard);
                const newScore = prev.score + linesCleared * 100 * prev.level;
                const newLinesCleared = prev.linesCleared + linesCleared;
                const newLevel = Math.floor(newLinesCleared / 10) + 1;
                
                console.log('Lines cleared:', linesCleared, 'New score:', newScore, 'New level:', newLevel);
                
                // Check game over
                if (prev.currentY <= 0) {
                    return { ...prev, gameOver: true, isPlaying: false };
                }

                // New piece
                const newPiece = pieces[Math.floor(Math.random() * pieces.length)];
                return {
                    ...prev,
                    board: clearedBoard,
                    currentPiece: newPiece,
                    currentX: 4,
                    currentY: 0,
                    score: newScore,
                    linesCleared: newLinesCleared,
                    level: newLevel
                };
            }
        });
    }, [gameState.isPlaying, gameState.gameOver]);

    // Move piece left/right
    const movePiece = (direction) => {
        if (!gameState.isPlaying || gameState.gameOver) return;

        setGameState(prev => {
            const newX = prev.currentX + direction;
            if (canPlacePiece(prev.currentPiece, newX, prev.currentY, prev.board)) {
                return { ...prev, currentX: newX };
            }
            return prev;
        });
    };

    // Rotate piece
    const rotatePiece = () => {
        if (!gameState.isPlaying || gameState.gameOver) return;

        setGameState(prev => {
            const rotated = {
                ...prev.currentPiece,
                shape: prev.currentPiece.shape[0].map((_, i) => 
                    prev.currentPiece.shape.map(row => row[i]).reverse()
                )
            };
            if (canPlacePiece(rotated, prev.currentX, prev.currentY, prev.board)) {
                return { ...prev, currentPiece: rotated };
            }
            return prev;
        });
    };

    // Handle keyboard input
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (!isVisible) return;

            // Handle ESC to close
            if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
                return;
            }

            // Handle space to start game if not playing
            if (e.key === ' ' && !gameState.isPlaying && !gameState.gameOver) {
                e.preventDefault();
                initGame();
                return;
            }

            if (!gameState.isPlaying) return;

            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    movePiece(-1);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    movePiece(1);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    moveDown();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    rotatePiece();
                    break;
                case ' ':
                    e.preventDefault();
                    // Drop piece - use a safer approach
                    setGameState(prev => {
                        let newY = prev.currentY;
                        while (canPlacePiece(prev.currentPiece, prev.currentX, newY + 1, prev.board)) {
                            newY++;
                        }
                        return { ...prev, currentY: newY };
                    });
                    break;
            }
        };

        if (isVisible) {
            window.addEventListener('keydown', handleKeyPress);
            return () => window.removeEventListener('keydown', handleKeyPress);
        }
    }, [isVisible, gameState.isPlaying]);

    // Game loop
    useEffect(() => {
        if (!gameState.isPlaying || gameState.gameOver) {
            if (gameLoopRef.current) {
                clearInterval(gameLoopRef.current);
                gameLoopRef.current = null;
            }
            return;
        }

        const speed = Math.max(100, 1000 - (gameState.level - 1) * 100);
        gameLoopRef.current = setInterval(moveDown, speed);
        
        return () => {
            if (gameLoopRef.current) {
                clearInterval(gameLoopRef.current);
                gameLoopRef.current = null;
            }
        };
    }, [gameState.isPlaying, gameState.gameOver, gameState.level, moveDown]);

    // Draw game
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const cellSize = 20;
        const boardWidth = 10 * cellSize;
        const boardHeight = 20 * cellSize;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw board
        for (let y = 0; y < 20; y++) {
            for (let x = 0; x < 10; x++) {
                if (gameState.board[y][x]) {
                    ctx.fillStyle = gameState.board[y][x];
                    ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
                    ctx.strokeStyle = '#1F2937';
                    ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
                }
            }
        }

        // Draw current piece
        if (gameState.currentPiece && gameState.isPlaying) {
            ctx.fillStyle = gameState.currentPiece.color;
            for (let py = 0; py < gameState.currentPiece.shape.length; py++) {
                for (let px = 0; px < gameState.currentPiece.shape[py].length; px++) {
                    if (gameState.currentPiece.shape[py][px]) {
                        const x = (gameState.currentX + px) * cellSize;
                        const y = (gameState.currentY + py) * cellSize;
                        ctx.fillRect(x, y, cellSize, cellSize);
                        ctx.strokeStyle = '#1F2937';
                        ctx.strokeRect(x, y, cellSize, cellSize);
                    }
                }
            }
        }
    }, [gameState]);

    // Initialize game when visible
    useEffect(() => {
        if (isVisible && !gameState.isPlaying) {
            initGame();
        }
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.8, y: 50 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.8, y: 50 }}
                    className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl border border-gray-700"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">🎮</span>
                            </div>
                            <h3 className="text-white text-2xl font-bold">Mini Tetris</h3>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white text-3xl hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center transition-all"
                        >
                            ×
                        </button>
                    </div>

                    {/* Game Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-gray-800 rounded-lg p-4 text-center">
                            <div className="text-blue-400 font-bold text-xl">{gameState.score}</div>
                            <div className="text-gray-400 text-sm">Score</div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-4 text-center">
                            <div className="text-green-400 font-bold text-xl">{gameState.level}</div>
                            <div className="text-gray-400 text-sm">Level</div>
                        </div>
                    </div>

                    {/* Game Over Message */}
                    {gameState.gameOver && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-900/50 border border-red-500 rounded-lg p-4 mb-4 text-center"
                        >
                            <div className="text-red-400 font-bold text-lg mb-2">Game Over!</div>
                            <div className="text-gray-300">Final Score: {gameState.score}</div>
                        </motion.div>
                    )}

                    {/* Game Canvas */}
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <canvas
                                ref={canvasRef}
                                width={200}
                                height={400}
                                className="border-2 border-gray-600 rounded-lg shadow-lg bg-gray-900"
                            />
                            {!gameState.isPlaying && !gameState.gameOver && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                                    <div className="text-center">
                                        <div className="text-white text-lg font-bold mb-2">Press Space to Start</div>
                                        <div className="text-gray-400 text-sm">Or use arrow keys</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-gray-800 rounded-lg p-3">
                            <div className="text-gray-300 text-sm font-medium mb-2">Movement</div>
                            <div className="text-gray-400 text-xs space-y-1">
                                <div>← → Move</div>
                                <div>↓ Drop Faster</div>
                                <div>↑ Rotate</div>
                            </div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-3">
                            <div className="text-gray-300 text-sm font-medium mb-2">Actions</div>
                            <div className="text-gray-400 text-xs space-y-1">
                                <div>Space: Drop</div>
                                <div>ESC: Close</div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        {gameState.gameOver ? (
                            <button
                                onClick={initGame}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium"
                            >
                                🎮 Play Again
                            </button>
                        ) : (
                            <button
                                onClick={initGame}
                                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-medium"
                            >
                                🚀 Start Game
                            </button>
                        )}
                        <button
                            onClick={onClose}
                            className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all font-medium"
                        >
                            Close
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default TetrisMini;
