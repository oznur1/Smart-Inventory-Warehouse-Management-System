
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

import { WarehousesService } from './warehouses.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { QueryWarehouseDto } from './dto/query-warehouse.dto';

@ApiTags('Warehouses')
@Controller('warehouses')
export class WarehousesController {
  constructor(
    private readonly warehousesService: WarehousesService,
  ) {}

  // Create a warehouse
  @Post()
  @ApiOperation({
    summary: 'Create a new warehouse',
  })
  @ApiResponse({
    status: 201,
    description: 'Warehouse created successfully.',
  })
  @ApiResponse({
    status: 409,
    description: 'Warehouse code already exists.',
  })
  create(
    @Body() createWarehouseDto: CreateWarehouseDto,
  ) {
    return this.warehousesService.create(createWarehouseDto);
  }

  // Get all warehouses
  @Get()
  @ApiOperation({
    summary: 'Get all warehouses with pagination and filters',
  })
  @ApiResponse({
    status: 200,
    description: 'Warehouses retrieved successfully.',
  })
  findAll(
    @Query() query: QueryWarehouseDto,
  ) {
    return this.warehousesService.findAll(query);
  }

  // Get a warehouse by ID
  @Get(':id')
  @ApiOperation({
    summary: 'Get a warehouse by ID',
  })
  @ApiParam({
    name: 'id',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Warehouse found.',
  })
  @ApiResponse({
    status: 404,
    description: 'Warehouse not found.',
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.warehousesService.findOne(id);
  }

  // Update a warehouse
  @Patch(':id')
  @ApiOperation({
    summary: 'Update a warehouse',
  })
  @ApiParam({
    name: 'id',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Warehouse updated successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Warehouse not found.',
  })
  @ApiResponse({
    status: 409,
    description: 'Warehouse code already exists.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateWarehouseDto: UpdateWarehouseDto,
  ) {
    return this.warehousesService.update(
      id,
      updateWarehouseDto,
    );
  }

  // Delete a warehouse
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a warehouse',
  })
  @ApiParam({
    name: 'id',
    type: Number,
  })
  @ApiResponse({
    status: 204,
    description: 'Warehouse deleted successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Warehouse not found.',
  })
  @ApiResponse({
    status: 409,
    description: 'Warehouse cannot be deleted because related locations exist.',
  })
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.warehousesService.remove(id);
  }
}
